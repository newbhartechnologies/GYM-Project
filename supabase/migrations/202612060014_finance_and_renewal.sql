alter table public.expenses add column category text not null default 'other'
  check(category in ('rent','utilities','equipment','staff','marketing','maintenance','other'));
alter table public.payments add constraint payment_refund_scope unique(gym_id,member_id,membership_id,id);
create table public.payment_refunds (
  id uuid primary key default gen_random_uuid(),gym_id uuid not null,
  member_id uuid not null,membership_id uuid not null,payment_id uuid not null,
  amount int not null check(amount>0),reason text not null check(length(trim(reason)) between 4 and 300),
  actor uuid not null references auth.users,created_at timestamptz not null default now(),
  foreign key(gym_id,member_id,membership_id,payment_id) references public.payments(gym_id,member_id,membership_id,id)
);
create index payment_refunds_term on public.payment_refunds(gym_id,membership_id);
alter table public.payment_refunds enable row level security;
revoke all on public.payment_refunds from public,anon,authenticated;
grant select on public.payment_refunds to authenticated;
create policy payment_refunds_read on public.payment_refunds for select to authenticated using (public.can_see_finance(gym_id,member_id));

create function public.record_payment_refund(g uuid,p uuid,refund_amount int,refund_reason text,request uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare payment public.payments; previous bigint;
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  select * into payment from public.payments where gym_id=g and id=p;
  if not found then raise exception 'Payment unavailable.'; end if;
  perform 1 from public.memberships where gym_id=g and id=payment.membership_id for update;
  if exists(select 1 from public.payment_refunds where gym_id=g and id=request and payment_id=p and amount=refund_amount and reason=trim(refund_reason)) then return request; end if;
  select coalesce(sum(amount),0) into previous from public.payment_refunds where gym_id=g and payment_id=p;
  if refund_amount is null or refund_amount<=0 or refund_amount>payment.amount-previous then raise exception 'Refund amount exceeds the refundable balance.'; end if;
  insert into public.payment_refunds(id,gym_id,member_id,membership_id,payment_id,amount,reason,actor)
    values(request,g,payment.member_id,payment.membership_id,p,refund_amount,trim(refund_reason),auth.uid());
  insert into public.audit_logs(gym_id,actor,action,subject,updated)
    values(g,auth.uid(),'payment.refunded',p,jsonb_build_object('refund',request,'amount',refund_amount,'reason',trim(refund_reason)));
  insert into public.notifications(gym_id,member_id,message) values(g,payment.member_id,'Your gym recorded a refund against your membership payment.');
  return request;
end $$;

create or replace function public.collect_payment(g uuid,subscription uuid,value int,payment_method text,request uuid)
returns uuid language plpgsql security definer set search_path='' as $$
declare term public.memberships; paid bigint; refunded bigint;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
  select * into term from public.memberships where gym_id=g and id=subscription for update;
  if not found then raise exception 'Membership unavailable.'; end if;
  if exists(select 1 from public.payments where id=request and gym_id=g and membership_id=subscription and amount=value and method=payment_method) then return request; end if;
  select coalesce(sum(amount),0) into paid from public.payments where gym_id=g and membership_id=subscription;
  select coalesce(sum(amount),0) into refunded from public.payment_refunds where gym_id=g and membership_id=subscription;
  if value is null or value<=0 or value>term.amount-paid+refunded then raise exception 'Payment exceeds the outstanding balance or is invalid.'; end if;
  insert into public.payments(id,gym_id,member_id,membership_id,amount,method,recorded_by)
    values(request,g,term.member_id,subscription,value,payment_method,auth.uid());
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'payment.collected',request);
  insert into public.notifications(gym_id,member_id,message) values(g,term.member_id,'Your membership payment was recorded.');
  return request;
end $$;

create table public.renewal_requests (
  id uuid primary key default gen_random_uuid(),gym_id uuid not null,member_id uuid not null,plan_id uuid not null,
  status text not null default 'pending' check(status in ('pending','approved','declined')),
  created_at timestamptz not null default now(),
  foreign key(gym_id,member_id) references public.members(gym_id,id),
  foreign key(gym_id,plan_id) references public.membership_plans(gym_id,id)
);
create unique index renewal_request_pending on public.renewal_requests(gym_id,member_id) where status='pending';
alter table public.renewal_requests enable row level security;
revoke all on public.renewal_requests from public,anon,authenticated;
grant select on public.renewal_requests to authenticated;
create policy renewal_request_read on public.renewal_requests for select to authenticated using (public.can_see_finance(gym_id,member_id));

create function public.request_membership_renewal(g uuid,p uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare m uuid; request_id uuid;
begin
  if public.gym_role(g) is distinct from 'member' then raise exception 'Member access required.'; end if;
  select id into m from public.members where gym_id=g and user_id=auth.uid() and status='active' for update;
  if m is null or not exists(select 1 from public.membership_plans plan where plan.gym_id=g and plan.id=p and plan.active
    and (plan.public_visible or exists(select 1 from public.memberships where gym_id=g and member_id=m and plan_id=p))) then
    raise exception 'Select an available membership plan.';
  end if;
  insert into public.renewal_requests(gym_id,member_id,plan_id) values(g,m,p) returning id into request_id;
  return request_id;
exception when unique_violation then raise exception 'A renewal request is already awaiting review.';
end $$;

create function public.review_membership_renewal(g uuid,r uuid,approved boolean) returns void
language plpgsql security definer set search_path='' as $$
declare req public.renewal_requests;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') or approved is null then raise exception 'Staff access required.'; end if;
  select * into req from public.renewal_requests where gym_id=g and id=r and status='pending' for update;
  if not found then raise exception 'Pending renewal request unavailable.'; end if;
  if approved then perform public.renew_membership(g,req.member_id,req.plan_id,r); end if;
  update public.renewal_requests set status=case when approved then 'approved' else 'declined' end where id=r;
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),case when approved then 'renewal.approved' else 'renewal.declined' end,r);
  if not approved then insert into public.notifications(gym_id,member_id,message) values(g,req.member_id,'Your gym declined the membership renewal request. Contact reception for details.'); end if;
end $$;

create trigger renewal_request_write_access before insert or update on public.renewal_requests
  for each row execute function public.check_gym_write_access();
revoke execute on function public.record_payment_refund(uuid,uuid,int,text,uuid),public.request_membership_renewal(uuid,uuid),
 public.review_membership_renewal(uuid,uuid,boolean) from public,anon,authenticated;
grant execute on function public.record_payment_refund(uuid,uuid,int,text,uuid),public.request_membership_renewal(uuid,uuid),
 public.review_membership_renewal(uuid,uuid,boolean) to authenticated;

create or replace function public.leaderboard(g uuid,period text)
returns table(display_name text,score bigint) language plpgsql stable security definer set search_path='' as $$
declare today date; since date; through_date date;
begin
  if public.gym_role(g) is null then raise exception 'Access denied.'; end if;
  select (now() at time zone timezone)::date into today from public.gyms where id=g;
  since:=case period when 'month' then date_trunc('month',today::timestamp)::date
    when 'previous_month' then (date_trunc('month',today::timestamp)-interval '1 month')::date
    else date_trunc('week',today::timestamp)::date end;
  through_date:=case when period='previous_month' then date_trunc('month',today::timestamp)::date-1 else today end;
  return query select split_part(m.name,' ',1),count(a.id)
  from public.members m join public.attendance a on (a.gym_id,a.member_id)=(m.gym_id,m.id)
  where m.gym_id=g and m.leaderboard and m.status='active' and a.attendance_date between since and through_date
  group by m.id,m.name order by count(a.id) desc,m.name,m.id limit 50;
end $$;
