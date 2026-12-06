alter table public.gym_users drop constraint gym_users_role_check;
alter table public.gym_users add constraint gym_users_role_check check(role in ('owner','manager','reception','trainer','member'));
alter table public.activation_codes drop constraint activation_codes_role_check;
alter table public.activation_codes add constraint activation_codes_role_check check(role in ('manager','reception','trainer','member'));
create or replace function public.gym_role(g uuid) returns text
language sql stable security definer set search_path='' as $$
  select case when role='manager' then 'reception' else role end
    from public.gym_users where gym_id=g and user_id=auth.uid() and suspended_at is null
$$;
alter table public.payments drop constraint payments_method_check;
alter table public.payments add constraint payments_method_check check(method in ('cash','upi','card','bank_transfer'));
alter table public.payments add column transaction_reference text check(length(transaction_reference)<=100);
create unique index payment_reference_unique on public.payments(gym_id,lower(transaction_reference))
  where transaction_reference is not null and method<>'cash';
alter table public.memberships add column created_at timestamptz;
alter table public.memberships alter column created_at set default now();
alter table public.gyms add column renewal_offsets int[] not null default '{7,3,1,0,-3}',
  add column renewal_whatsapp_template text not null default E'Hello [Member Name],\n\nYour membership at [Gym Name] will expire on [Expiry Date].\n\nPlease renew your membership to continue your fitness journey without interruption.\n\nMembership Plan: [Plan Name]\nRenewal Amount: ₹[Amount]\n\nThank you,\n[Gym Name]',
  add column block_expired_attendance boolean not null default true;
alter table public.notifications add column reminder_term_id uuid,
  add column cancelled_at timestamptz,
  add foreign key(gym_id,member_id,reminder_term_id) references public.memberships(gym_id,member_id,id);
create table public.notification_reads(
  id uuid primary key default gen_random_uuid(),gym_id uuid not null references public.gyms,
  notification_id uuid not null references public.notifications,reader uuid not null references auth.users,
  read_at timestamptz not null default now(),unique(notification_id,reader)
);
alter table public.notification_reads enable row level security;
revoke all on public.notification_reads from public,anon,authenticated;
grant select on public.notification_reads to authenticated;
create policy own_notification_reads on public.notification_reads for select to authenticated
  using (reader=auth.uid() and public.gym_role(gym_id) is not null);
create policy staff_renewal_reminders on public.notifications for select to authenticated
  using(reminder_term_id is not null and public.gym_role(gym_id) in ('owner','reception'));

create table public.membership_renewal_transactions(
  id uuid primary key,gym_id uuid not null,member_id uuid not null,
  previous_term uuid,renewed_term uuid not null,payment_id uuid references public.payments,
  discount int not null check(discount>=0),paid int not null check(paid>=0),
  outstanding int not null check(outstanding>=0),method text,transaction_reference text,
  notes text not null check(length(notes)<=600),actor uuid not null references auth.users,
  renewed_at timestamptz not null default now(),
  foreign key(gym_id,member_id,previous_term) references public.memberships(gym_id,member_id,id),
  foreign key(gym_id,member_id,renewed_term) references public.memberships(gym_id,member_id,id),
  unique(gym_id,renewed_term)
);
alter table public.membership_renewal_transactions enable row level security;
revoke all on public.membership_renewal_transactions from public,anon,authenticated;
grant select on public.membership_renewal_transactions to authenticated;
create policy renewal_transactions_read on public.membership_renewal_transactions for select to authenticated using (
  public.can_see_finance(gym_id,member_id));
create index renewed_at_by_gym on public.membership_renewal_transactions(gym_id,renewed_at);
create index reminders_member_term on public.notifications(gym_id,member_id,reminder_term_id) where reminder_term_id is not null;

create or replace function public.set_staff_suspension(g uuid,staff uuid,suspend boolean) returns void
language plpgsql security definer set search_path='' as $$
declare changed uuid;
begin
  if public.gym_role(g) is distinct from 'owner' or suspend is null then raise exception 'Owner access required.'; end if;
  update public.gym_users set suspended_at=case when suspend then now() else null end
    where gym_id=g and user_id=staff and role in ('manager','reception','trainer')
    and (suspended_at is null)=suspend returning user_id into changed;
  if changed is null then raise exception 'No applicable staff account found.'; end if;
  insert into public.audit_logs(gym_id,actor,action,subject)
    values(g,auth.uid(),case when suspend then 'staff.suspended' else 'staff.reactivated' end,staff);
end $$;

create or replace function public.renew_membership(g uuid,m uuid,p uuid,request uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare plan public.membership_plans; previous public.memberships; start_day date;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
  perform 1 from public.members where gym_id=g and id=m and status='active' for update;
  if not found then raise exception 'Active member required.'; end if;
  if exists(select 1 from public.memberships where id=request and gym_id=g and member_id=m and plan_id=p) then return request; end if;
  select * into plan from public.membership_plans where gym_id=g and id=p and active;
  if not found then raise exception 'Active plan required.'; end if;
  select (now() at time zone timezone)::date into start_day from public.gyms where id=g;
  select * into previous from public.memberships where gym_id=g and member_id=m order by ends desc,starts desc,id limit 1;
  start_day:=greatest(start_day,previous.ends+1);
  insert into public.memberships(id,gym_id,member_id,plan_id,starts,ends,amount)
    values(request,g,m,p,start_day,start_day+plan.days-1,plan.price);
  if previous.id is not null then
    insert into public.membership_renewal_transactions(id,gym_id,member_id,previous_term,renewed_term,discount,paid,outstanding,notes,actor)
      values(request,g,m,previous.id,request,0,0,plan.price,'',auth.uid());
  end if;
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'membership.renewed',request);
  insert into public.notifications(gym_id,member_id,message) values(g,m,'Your membership has been renewed.');
  return request;
end $$;

create function public.cancel_old_renewal_reminders() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  update public.notifications n set cancelled_at=now()
    where n.gym_id=new.gym_id and n.member_id=new.member_id and n.cancelled_at is null
    and (n.reminder_term_id is not null or n.delivery_key like 'renewal:%' or n.delivery_key like 'expired:%')
    and exists(select 1 from public.memberships t where t.gym_id=new.gym_id and t.member_id=new.member_id and t.id<>new.id and t.ends<new.ends);
  return new;
end $$;
create trigger cancel_old_renewal_reminders after insert on public.memberships
  for each row execute function public.cancel_old_renewal_reminders();

create function public.configure_renewal_policy(g uuid,offsets int[],template text,block_expired boolean) returns void
language plpgsql security definer set search_path='' as $$
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  if offsets is null or cardinality(offsets)>12 or array_position(offsets,null) is not null
    or exists(select 1 from unnest(offsets) x where x not between -30 and 60)
    or template is null or length(trim(template)) not between 5 and 1200 or block_expired is null
    then raise exception 'Enter valid reminder offsets and a message template.'; end if;
  update public.gyms set renewal_offsets=array(select distinct x from unnest(offsets) x order by x desc),
    renewal_whatsapp_template=template,block_expired_attendance=block_expired where id=g;
end $$;

create function public.mark_notification_read(g uuid,n uuid) returns void
language plpgsql security definer set search_path='' as $$
begin
  if not exists(select 1 from public.notifications x where x.gym_id=g and x.id=n and x.cancelled_at is null
    and ((x.reminder_term_id is not null and public.gym_role(g) in ('owner','reception'))
      or (public.gym_role(g)='member' and public.can_see_member(g,x.member_id)))) then raise exception 'Notification unavailable.'; end if;
  insert into public.notification_reads(gym_id,notification_id,reader) values(g,n,auth.uid()) on conflict do nothing;
end $$;

create function public.process_membership_renewal(g uuid,m uuid,p uuid,requested_start date,discount_paise int,paid_paise int,
  payment_method text,payment_reference text,renewal_notes text,request uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare today date; min_start date; begins date; previous public.memberships; plan public.membership_plans;
  net int; payment uuid; existing public.membership_renewal_transactions; ref text:=nullif(trim(payment_reference),'');
  clean_notes text:=coalesce(trim(renewal_notes),'');
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Staff access required.'; end if;
  if request is null or requested_start is null then raise exception 'A renewal request ID and start date are required.'; end if;
  perform 1 from public.members where gym_id=g and id=m and status='active' for update;
  if not found then raise exception 'Active member required.'; end if;
  select * into existing from public.membership_renewal_transactions where id=request and gym_id=g and member_id=m;
  if found then
    if existing.discount is distinct from discount_paise or existing.paid is distinct from paid_paise
      or existing.method is distinct from payment_method or existing.transaction_reference is distinct from ref
      or existing.notes is distinct from clean_notes
      or not exists(select 1 from public.memberships where id=existing.renewed_term and plan_id=p
        and (requested_start is null or starts=requested_start)) then raise exception 'This request ID already belongs to a different renewal.'; end if;
    return existing.renewed_term;
  end if;
  select * into plan from public.membership_plans where gym_id=g and id=p and active;
  if not found then raise exception 'Select an active membership plan.'; end if;
  select (now() at time zone timezone)::date into today from public.gyms where id=g;
  select * into previous from public.memberships where gym_id=g and member_id=m order by ends desc,starts desc,id limit 1;
  min_start:=greatest(today,previous.ends+1);
  begins:=coalesce(requested_start,min_start);
  if begins<min_start then raise exception 'Choose a start date on or after %.',min_start; end if;
  if discount_paise is null or discount_paise<0 or discount_paise>plan.price or paid_paise is null or paid_paise<0
    or paid_paise>plan.price-discount_paise or (paid_paise=0 and payment_method is not null)
    or (paid_paise>0 and coalesce(payment_method,'') not in ('cash','upi','card','bank_transfer'))
    or length(clean_notes)>600 or coalesce(length(ref),0)>100 then raise exception 'Review the renewal amounts and payment details.'; end if;
  if paid_paise>0 and payment_method<>'cash' and ref is null then raise exception 'Enter the payment transaction reference.'; end if;
  net:=plan.price-discount_paise;
  insert into public.memberships(id,gym_id,member_id,plan_id,starts,ends,amount)
    values(request,g,m,p,begins,begins+plan.days-1,net);
  if paid_paise>0 then
    insert into public.payments(gym_id,member_id,membership_id,amount,method,recorded_by,transaction_reference)
      values(g,m,request,paid_paise,payment_method,auth.uid(),ref) returning id into payment;
  end if;
  insert into public.membership_renewal_transactions(id,gym_id,member_id,previous_term,renewed_term,payment_id,discount,paid,outstanding,method,transaction_reference,notes,actor)
    values(request,g,m,previous.id,request,payment,discount_paise,paid_paise,net-paid_paise,payment_method,ref,clean_notes,auth.uid());
  insert into public.audit_logs(gym_id,actor,action,subject,updated)
    values(g,auth.uid(),'membership.renewal_processed',request,jsonb_build_object('member_id',m,'payment_id',payment,'amount',net));
  insert into public.notifications(gym_id,member_id,message) values(g,m,format('Membership renewed through %s.',begins+plan.days-1));
  return request;
end $$;

create or replace function public.enqueue_renewal_reminders() returns bigint
language plpgsql security definer set search_path='' as $$
declare item record; term public.memberships; gap int; result bigint:=0;
begin
  for item in select m.id,m.gym_id,g.name,g.renewal_offsets,(now() at time zone g.timezone)::date as today
    from public.members m join public.gyms g on g.id=m.gym_id
    join public.saas_subscriptions s on s.gym_id=g.id
    where m.status='active' and m.renewal_reminders
      and (s.status='active' or (s.status='trial' and s.trial_ends>now()))
    for update of m skip locked
  loop
    select * into term from public.memberships where gym_id=item.gym_id and member_id=item.id order by ends desc,starts desc,id limit 1;
    gap:=term.ends-item.today;
    if term.id is not null and term.starts<=item.today and gap=any(item.renewal_offsets) then
      insert into public.notifications(gym_id,member_id,message,delivery_key,reminder_term_id)
      values(item.gym_id,item.id,case when gap<0 then format('Your membership at %s expired on %s.',item.name,term.ends)
        when gap=0 then format('Your membership at %s expires today.',item.name)
        else format('Your membership at %s expires on %s.',item.name,term.ends) end,
        'renewal:'||term.id::text||':'||gap,term.id)
      on conflict do nothing;
      if found then result:=result+1; end if;
    end if;
  end loop;
  return result;
end $$;

revoke execute on function public.cancel_old_renewal_reminders(),public.configure_renewal_policy(uuid,int[],text,boolean),
 public.mark_notification_read(uuid,uuid),public.process_membership_renewal(uuid,uuid,uuid,date,int,int,text,text,text,uuid)
 from public,anon,authenticated;
grant execute on function public.configure_renewal_policy(uuid,int[],text,boolean),public.mark_notification_read(uuid,uuid),
 public.process_membership_renewal(uuid,uuid,uuid,date,int,int,text,text,text,uuid) to authenticated;
