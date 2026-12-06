create function public.create_gym(n text,s text,z text,a text,c text,o time,cl time,rest int[],p text,d int,cost int,tier text)
returns uuid language plpgsql security definer set search_path = '' as $$
declare g uuid;
begin
  if auth.uid() is null or not exists(select 1 from pg_catalog.pg_timezone_names where name = z) then
    raise exception 'Sign in and select a valid timezone.';
  end if;
  insert into public.gyms(name,slug,timezone,address,contact,opens,closes,rest_days)
    values(trim(n),s,z,a,c,o,cl,rest) returning id into g;
  insert into public.gym_users values(g,auth.uid(),'owner');
  insert into public.branches(gym_id,name) values(g,'Main Branch');
  insert into public.membership_plans(gym_id,name,days,price) values(g,p,d,cost);
  insert into public.saas_subscriptions(gym_id,plan,member_limit)
    values(g,tier,case tier when 'Starter' then 100 when 'Pro' then 300 else 1000 end);
  return g;
end $$;

create function public.save_member(g uuid,m uuid,n text,ph text,st text,days int[])
returns uuid language plpgsql security definer set search_path = '' as $$
declare result uuid; cap int; old_status text;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
  if st <> 'active' and public.gym_role(g) <> 'owner' then raise exception 'Owner access required.'; end if;
  select member_limit into cap from public.saas_subscriptions where gym_id = g for update;
  select status into old_status from public.members where gym_id = g and id = m;
  if old_status is distinct from 'active' and st = 'active' and
    (select count(*) from public.members where gym_id = g and status = 'active') >= cap then
    raise exception 'Member limit reached. Upgrade your FitStreak plan.';
  end if;
  if m is null then
    insert into public.members(gym_id,name,phone,status,schedule) values(g,trim(n),ph,st,days) returning id into result;
  else
    update public.members set name = trim(n),phone = ph,status = st,
      schedule = case when public.gym_role(g) = 'owner' then days else schedule end
      where gym_id = g and id = m and (public.gym_role(g) = 'owner' or status = 'active') returning id into result;
  end if;
  if result is null then raise exception 'Member unavailable.'; end if;
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'member.saved',result);
  return result;
end $$;

create function public.issue_activation(g uuid,r text,e text,m uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare code uuid;
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  if length(e) > 254 or e not like '%_@_%._%' then raise exception 'Invalid email.'; end if;
  insert into public.activation_codes(gym_id,role,email,member_id) values(g,r,lower(trim(e)),m) returning id into code;
  return code;
end $$;

create function public.accept_activation(code uuid,slug text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare invite public.activation_codes; email_address text;
begin
  select lower(email) into email_address from auth.users where id = auth.uid() and email_confirmed_at is not null;
  select ac.* into invite from public.activation_codes ac join public.gyms gy on gy.id = ac.gym_id
    where ac.id = code and gy.slug = accept_activation.slug and ac.expires_at > now() and ac.email = email_address for update of ac;
  if not found then raise exception 'Invalid or expired invitation for this account.'; end if;
  insert into public.gym_users values(invite.gym_id,auth.uid(),invite.role);
  if invite.member_id is not null then
    update public.members set user_id = auth.uid() where gym_id = invite.gym_id and id = invite.member_id and user_id is null;
    if not found then raise exception 'Member already activated.'; end if;
  end if;
  delete from public.activation_codes where id = code;
  return invite.gym_id;
end $$;

create function public.assign_trainer(g uuid,m uuid,t uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if public.gym_role(g) is distinct from 'owner' or
    (t is not null and not exists(select 1 from public.gym_users where gym_id=g and user_id=t and role='trainer')) then
    raise exception 'Invalid trainer assignment.';
  end if;
  update public.members set trainer_id=t where gym_id=g and id=m;
  if not found then raise exception 'Member unavailable.'; end if;
end $$;

create function public.renew_membership(g uuid,m uuid,p uuid,request uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare plan public.membership_plans; start_day date; end_day date;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
  perform 1 from public.members where gym_id=g and id=m and status='active' for update;
  if not found then raise exception 'Active member required.'; end if;
  if exists(select 1 from public.memberships where id=request and gym_id=g and member_id=m and plan_id=p) then return request; end if;
  select * into plan from public.membership_plans where gym_id=g and id=p and active;
  if not found then raise exception 'Active plan required.'; end if;
  select (now() at time zone timezone)::date into start_day from public.gyms where id=g;
  select max(ends) into end_day from public.memberships where gym_id=g and member_id=m;
  start_day := greatest(start_day,end_day+1);
  insert into public.memberships values(request,g,m,p,start_day,start_day+plan.days-1,plan.price);
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'membership.renewed',request);
  insert into public.notifications(gym_id,member_id,message) values(g,m,'Your membership has been renewed.');
  return request;
end $$;

create function public.collect_payment(g uuid,subscription uuid,value int,payment_method text,request uuid)
returns uuid language plpgsql security definer set search_path = '' as $$
declare term public.memberships; paid bigint;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
  select * into term from public.memberships where gym_id=g and id=subscription for update;
  if not found then raise exception 'Membership unavailable.'; end if;
  if exists(select 1 from public.payments where id=request and gym_id=g and membership_id=subscription and amount=value and method=payment_method) then
    return request;
  end if;
  select coalesce(sum(amount),0) into paid from public.payments where gym_id=g and membership_id=subscription;
  if value <= 0 or value > term.amount-paid then raise exception 'Payment exceeds the outstanding balance or is invalid.'; end if;
  insert into public.payments(id,gym_id,member_id,membership_id,amount,method,recorded_by)
    values(request,g,term.member_id,subscription,value,payment_method,auth.uid());
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'payment.collected',request);
  insert into public.notifications(gym_id,member_id,message) values(g,term.member_id,'Your membership payment was recorded.');
  return request;
end $$;

create function public.streak_totals(g uuid,m uuid)
returns table(current_streak int,longest_streak int,total int)
language plpgsql stable security definer set search_path = '' as $$
declare today date; first_day date; workout_days int[]; gym_rest int[];
begin
  select (now() at time zone gy.timezone)::date, mb.schedule, gy.rest_days into today,workout_days,gym_rest
    from public.members mb join public.gyms gy on gy.id=mb.gym_id where mb.gym_id=g and mb.id=m;
  select min(attendance_date),count(*)::int into first_day,total from public.attendance where gym_id=g and member_id=m;
  with days as (
    select first_day + offset_day as day from pg_catalog.generate_series(0,today-first_day) offset_day
  ), classified as (
    select day,
      extract(dow from day)::int = any(workout_days)
      and not (extract(dow from day)::int = any(gym_rest))
      and not exists(select 1 from public.gym_holidays where gym_id=g and day between starts and ends)
      and not exists(select 1 from public.membership_freezes where gym_id=g and member_id=m and protects_streak and day between starts and ends) as eligible,
      exists(select 1 from public.attendance where gym_id=g and member_id=m and attendance_date=day) as checked
    from days
  ), runs as (
    select day,eligible and checked as counted,
      count(*) filter (where eligible and not checked and day < today) over (order by day) as run
    from classified
  ), lengths as (
    select run,count(*) filter (where counted)::int as length from runs group by run
  )
  select coalesce((select length from lengths order by run desc limit 1),0),coalesce(max(length),0)
    into current_streak,longest_streak from lengths;
  return next;
end $$;

create function public.member_streak(g uuid,m uuid)
returns table(current_streak int,longest_streak int,total int)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.can_see_member(g,m) then raise exception 'Access denied.'; end if;
  return query select * from public.streak_totals(g,m);
end $$;

create function public.issue_qr(g uuid,b uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare token uuid;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
  if not exists(select 1 from public.saas_subscriptions where gym_id=g and plan in ('Pro','Business')
   and (status='active' or (status='trial' and trial_ends>now()))) then raise exception 'QR attendance requires Pro or Business.'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(b::text,0));
  select id into token from public.qr_sessions where gym_id=g and branch_id=b and expires_at > now() + interval '42 seconds'
    order by expires_at desc limit 1;
  if token is not null then return token; end if;
  delete from public.qr_sessions where expires_at <= now() and gym_id=g;
  insert into public.qr_sessions(gym_id,branch_id,expires_at,issuer)
    values(g,b,now()+interval '45 seconds',auth.uid()) returning id into token;
  return token;
end $$;

create function public.check_in(g uuid,m uuid,b uuid,token uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare today date; member public.members; branch uuid; src text; check_id uuid; stats record; tries int; badge int;
begin
  if auth.uid() is null then raise exception 'Sign in required.'; end if;
  if token is not null then
    insert into public.qr_attempts values(auth.uid(),now(),1)
    on conflict(user_id) do update set
      attempts=case when public.qr_attempts.window_start <= now()-interval '1 minute' then 1 else least(20,public.qr_attempts.attempts+1) end,
      window_start=case when public.qr_attempts.window_start <= now()-interval '1 minute' then now() else public.qr_attempts.window_start end
    returning attempts into tries;
    if tries>12 then return jsonb_build_object('error','Too many scans. Try again in a minute.'); end if;
    select branch_id into branch from public.qr_sessions where id=token and gym_id=g and expires_at>now();
    if branch is null then return jsonb_build_object('error','Invalid or expired QR code for this gym.'); end if;
    if public.gym_role(g) is distinct from 'member' then return jsonb_build_object('error','Member account required.'); end if;
    select * into member from public.members where gym_id=g and user_id=auth.uid() for update;
    src := 'qr';
  else
    if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
    select id into branch from public.branches where id=b and gym_id=g;
    select * into member from public.members where gym_id=g and id=m for update;
    src := 'manual';
  end if;
  if branch is null or member.id is null or member.status <> 'active' then
    return jsonb_build_object('error','Active member and valid branch required.');
  end if;
  select (now() at time zone timezone)::date into today from public.gyms where id=g;
  if not exists(select 1 from public.memberships where gym_id=g and member_id=member.id and today between starts and ends)
    or exists(select 1 from public.membership_freezes where gym_id=g and member_id=member.id and today between starts and ends)
    or exists(select 1 from public.gym_holidays where gym_id=g and today between starts and ends) then
    return jsonb_build_object('error','Check-in is unavailable for this membership or date.');
  end if;
  insert into public.attendance(gym_id,member_id,branch_id,attendance_date,source,recorded_by)
    values(g,member.id,branch,today,src,auth.uid()) on conflict (gym_id,member_id,attendance_date) do nothing returning id into check_id;
  select * into stats from public.streak_totals(g,member.id);
  if check_id is not null then
    if src='manual' then insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'attendance.manual',check_id); end if;
    insert into public.notifications(gym_id,member_id,message) values(g,member.id,'Attendance recorded.');
    for badge in
      insert into public.member_achievements(gym_id,member_id,milestone)
      select g,member.id,level from unnest(array[3,7,15,30,100,365]) level where level<=stats.current_streak
      on conflict (gym_id,member_id,milestone) do nothing returning milestone
    loop
      insert into public.notifications(gym_id,member_id,message)
        values(g,member.id,format('You unlocked the %s-day streak achievement!',badge));
    end loop;
  end if;
  return to_jsonb(stats)||jsonb_build_object('recorded',check_id is not null);
end $$;

create function public.leaderboard(g uuid,period text)
returns table(display_name text,score bigint)
language plpgsql stable security definer set search_path = '' as $$
declare today date; since date;
begin
  if public.gym_role(g) is null then raise exception 'Access denied.'; end if;
  select (now() at time zone timezone)::date into today from public.gyms where id=g;
  since := case when period='month' then date_trunc('month',today::timestamp)::date else date_trunc('week',today::timestamp)::date end;
  return query select split_part(m.name,' ',1),count(a.id)
  from public.members m join public.attendance a on (a.gym_id,a.member_id)=(m.gym_id,m.id)
  where m.gym_id=g and m.leaderboard and m.status='active' and a.attendance_date between since and today
  group by m.id,m.name order by count(a.id) desc,m.name,m.id limit 50;
end $$;

create function public.set_leaderboard(g uuid,enabled boolean) returns void
language sql security definer set search_path = '' as $$
  update public.members set leaderboard=enabled where gym_id=g and user_id=auth.uid() and public.gym_role(g)='member'
$$;

create function public.submit_enquiry(n text,e text,msg text) returns void
language sql security definer set search_path = '' as $$
  insert into public.enquiries(name,email,message) values(trim(n),lower(trim(e)),trim(msg))
$$;

do $$
declare fn record;
begin
  for fn in select p.oid::regprocedure as signature, p.proname from pg_catalog.pg_proc p
    join pg_catalog.pg_namespace n on n.oid=p.pronamespace where n.nspname='public'
    and p.proname in ('gym_role','is_platform_admin','can_see_member','can_see_finance','create_gym','save_member',
      'issue_activation','accept_activation','assign_trainer','renew_membership','collect_payment','streak_totals',
      'member_streak','issue_qr','check_in','leaderboard','set_leaderboard','submit_enquiry')
  loop
    execute format('revoke execute on function %s from public,anon,authenticated',fn.signature);
    if fn.proname <> 'streak_totals' then execute format('grant execute on function %s to authenticated',fn.signature); end if;
    if fn.proname = 'submit_enquiry' then execute format('grant execute on function %s to anon',fn.signature); end if;
  end loop;
end $$;
