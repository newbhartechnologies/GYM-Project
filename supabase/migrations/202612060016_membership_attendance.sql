create function public.apply_membership_check_in(g uuid,m uuid,b uuid,token uuid,override_reason text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare today date; member public.members; branch uuid; src text; check_id uuid; stats record; tries int; badge int;
  previous_streak int; gym_name text; increase int; block_expired boolean; expired_visit boolean;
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
    src:='qr';
  else
    if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
    select id into branch from public.branches where id=b and gym_id=g;
    select * into member from public.members where gym_id=g and id=m for update;
    src:='manual';
  end if;
  if branch is null or member.id is null or member.status<>'active' then
    return jsonb_build_object('error','Active member and valid branch required.');
  end if;
  select (now() at time zone timezone)::date,name,block_expired_attendance into today,gym_name,block_expired from public.gyms where id=g;
  expired_visit:=not exists(select 1 from public.memberships where gym_id=g and member_id=member.id and today between starts and ends);
  if expired_visit then
    if not exists(select 1 from public.memberships where gym_id=g and member_id=member.id and ends<today) then
      return jsonb_build_object('error','An active membership is required.');
    end if;
    if block_expired and override_reason is null then
      return jsonb_build_object('error','Your membership has expired. Request a renewal or contact reception.');
    end if;
  end if;
  if exists(select 1 from public.membership_freezes where gym_id=g and member_id=member.id and today between starts and ends)
    or exists(select 1 from public.gym_holidays where gym_id=g and today between starts and ends) then
    return jsonb_build_object('error','Check-in is unavailable for this membership or date.');
  end if;
  select current_streak into previous_streak from public.streak_totals(g,member.id);
  insert into public.attendance(gym_id,member_id,branch_id,attendance_date,source,recorded_by)
    values(g,member.id,branch,today,src,auth.uid()) on conflict (gym_id,member_id,attendance_date) do nothing returning id into check_id;
  select * into stats from public.streak_totals(g,member.id);
  increase:=greatest(0,stats.current_streak-previous_streak);
  if check_id is not null then
    if src='manual' then
      insert into public.audit_logs(gym_id,actor,action,subject,updated) values(g,auth.uid(),
        case when override_reason is not null and expired_visit then 'attendance.expiry_override' else 'attendance.manual' end,
        check_id,jsonb_build_object('reason',override_reason,'expired_membership',expired_visit));
    end if;
    insert into public.notifications(gym_id,member_id,message) values(g,member.id,
      format('Attendance at %s recorded. Current streak: %s days.',gym_name,stats.current_streak));
    for badge in
      insert into public.member_achievements(gym_id,member_id,milestone)
      select g,member.id,level from unnest(array[3,7,15,30,100,365]) level where level<=stats.current_streak
      on conflict (gym_id,member_id,milestone) do nothing returning milestone
    loop
      insert into public.notifications(gym_id,member_id,message)
        values(g,member.id,format('You unlocked the %s-day streak achievement at %s!',badge,gym_name));
    end loop;
  end if;
  return to_jsonb(stats)||jsonb_build_object('recorded',check_id is not null,'streak_increase',increase);
end $$;

create or replace function public.check_in(g uuid,m uuid,b uuid,token uuid) returns jsonb
language sql security definer set search_path='' as $$
  select public.apply_membership_check_in(g,m,b,token,null)
$$;

create function public.override_membership_attendance(g uuid,m uuid,b uuid,reason text) returns jsonb
language plpgsql security definer set search_path='' as $$
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Staff access required.'; end if;
  if reason is null or length(trim(reason)) not between 4 and 300 then raise exception 'Provide an override reason.'; end if;
  return public.apply_membership_check_in(g,m,b,null,trim(reason));
end $$;

revoke execute on function public.apply_membership_check_in(uuid,uuid,uuid,uuid,text),
 public.override_membership_attendance(uuid,uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.override_membership_attendance(uuid,uuid,uuid,text) to authenticated;
