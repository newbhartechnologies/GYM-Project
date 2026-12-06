create table public.saas_plans (
  name text primary key check (name in ('Starter','Pro','Business')),
  monthly_paise int not null check (monthly_paise >= 0),
  annual_paise int check (annual_paise >= 0),
  trial_days int not null check (trial_days between 1 and 90),
  member_limit int not null check (member_limit > 0),
  branch_limit int not null check (branch_limit > 0),
  qr_enabled boolean not null
);
insert into public.saas_plans values
 ('Starter',49900,null,14,100,1,false),('Pro',99900,null,14,300,1,true),('Business',199900,null,14,1000,3,true);
alter table public.saas_subscriptions add constraint subscription_plan_fk foreign key (plan) references public.saas_plans;
alter table public.saas_subscriptions add column previous_status text check (previous_status in ('trial','active','expired'));

create table public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references public.gyms,
  subject text not null check (length(trim(subject)) between 4 and 120),
  message text not null check (length(trim(message)) between 10 and 3000),
  status text not null default 'open' check (status in ('open','resolved')),
  created_at timestamptz not null default now()
);
create table public.platform_audit_logs (
  id uuid primary key default gen_random_uuid(), actor uuid not null references auth.users,
  action text not null, details jsonb not null, created_at timestamptz not null default now()
);
alter table public.saas_plans enable row level security;
alter table public.support_tickets enable row level security;
alter table public.platform_audit_logs enable row level security;
revoke all on public.saas_plans,public.support_tickets,public.platform_audit_logs from public,anon,authenticated;
grant select on public.saas_plans to anon,authenticated;
grant select on public.support_tickets,public.platform_audit_logs to authenticated;
grant insert(subject,message,gym_id) on public.support_tickets to authenticated;
create policy pricing_read on public.saas_plans for select to anon,authenticated using (true);
create policy tickets_read on public.support_tickets for select to authenticated using (
  public.gym_role(gym_id)='owner' or public.is_platform_admin());
create policy ticket_create on public.support_tickets for insert to authenticated with check (public.gym_role(gym_id)='owner');
create policy platform_audit_read on public.platform_audit_logs for select to authenticated using (public.is_platform_admin());

create function public.apply_trial_terms() returns trigger language plpgsql set search_path = '' as $$
declare terms public.saas_plans;
begin
  select * into strict terms from public.saas_plans where name=new.plan;
  new.member_limit := terms.member_limit;
  new.trial_ends := now() + make_interval(days => terms.trial_days);
  return new;
end $$;
revoke execute on function public.apply_trial_terms() from public,anon,authenticated;
create trigger apply_trial_terms before insert on public.saas_subscriptions
  for each row execute function public.apply_trial_terms();

create function public.manage_subscription(g uuid,action text,extra_days int default null) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_platform_admin() then raise exception 'Platform access required.'; end if;
  if action='suspend' then
    update public.saas_subscriptions set previous_status=status,status='suspended' where gym_id=g and status<>'suspended';
  elsif action='restore_trial' then
    update public.saas_subscriptions set status=coalesce(previous_status,'trial'),previous_status=null where gym_id=g and status='suspended';
  elsif action='extend_trial' and extra_days between 1 and 90 then
    update public.saas_subscriptions set trial_ends=greatest(trial_ends,now())+make_interval(days=>extra_days)
      where gym_id=g and status='trial';
  else raise exception 'Unsupported subscription action.';
  end if;
  if not found then raise exception 'No applicable subscription found.'; end if;
  insert into public.platform_audit_logs(actor,action,details)
    values(auth.uid(),action,jsonb_build_object('gym_id',g,'extra_days',extra_days));
end $$;

create function public.manage_plan(tier text,monthly int,annual int,trial int,members int,branches int,qr boolean)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_platform_admin() then raise exception 'Platform access required.'; end if;
  update public.saas_plans set monthly_paise=monthly,annual_paise=annual,trial_days=trial,member_limit=members,
    branch_limit=branches,qr_enabled=qr where name=tier;
  if not found then raise exception 'Plan unavailable.'; end if;
  insert into public.platform_audit_logs(actor,action,details) values(auth.uid(),'plan.updated',jsonb_build_object('plan',tier));
end $$;

create function public.resolve_ticket(ticket uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_platform_admin() then raise exception 'Platform access required.'; end if;
  update public.support_tickets set status='resolved' where id=ticket and status='open';
  if not found then raise exception 'Open ticket unavailable.'; end if;
  insert into public.platform_audit_logs(actor,action,details) values(auth.uid(),'ticket.resolved',jsonb_build_object('ticket',ticket));
end $$;

create function public.check_gym_write_access() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if not exists(select 1 from public.saas_subscriptions where gym_id=new.gym_id
    and (status='active' or (status='trial' and trial_ends>now()))) then raise exception 'Gym workspace subscription is inactive.'; end if;
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['members','memberships','payments','attendance','qr_sessions','coaching_plans','expenses','gym_holidays','membership_freezes','activation_codes']
  loop
    execute format('create trigger require_active_workspace before insert or update on public.%I for each row execute function public.check_gym_write_access()',t);
  end loop;
end $$;
revoke execute on function public.check_gym_write_access() from public,anon,authenticated;
revoke execute on function public.manage_subscription(uuid,text,int),public.manage_plan(text,int,int,int,int,int,boolean),public.resolve_ticket(uuid) from public,anon,authenticated;
grant execute on function public.manage_subscription(uuid,text,int),public.manage_plan(text,int,int,int,int,int,boolean),public.resolve_ticket(uuid) to authenticated;

create or replace function public.issue_qr(g uuid,b uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare token uuid;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Access denied.'; end if;
  if not exists(select 1 from public.saas_subscriptions s join public.saas_plans p on p.name=s.plan
   where s.gym_id=g and p.qr_enabled and (s.status='active' or (s.status='trial' and s.trial_ends>now()))) then
    raise exception 'QR attendance is unavailable for this subscription.';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(b::text,0));
  select id into token from public.qr_sessions where gym_id=g and branch_id=b and expires_at > now() + interval '42 seconds'
    order by expires_at desc limit 1;
  if token is not null then return token; end if;
  delete from public.qr_sessions where expires_at <= now() and gym_id=g;
  insert into public.qr_sessions(gym_id,branch_id,expires_at,issuer)
    values(g,b,now()+interval '45 seconds',auth.uid()) returning id into token;
  return token;
end $$;
