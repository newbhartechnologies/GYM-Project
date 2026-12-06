create table public.gyms (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  timezone text not null,
  address text not null default '',
  contact text not null default '',
  opens time not null default '06:00',
  closes time not null default '22:00',
  rest_days int[] not null default '{0}' check (rest_days <@ array[0,1,2,3,4,5,6]),
  created_at timestamptz not null default now()
);
create table public.gym_users (
  gym_id uuid references public.gyms not null,
  user_id uuid references auth.users not null,
  role text not null check (role in ('owner','reception','trainer','member')),
  primary key (gym_id,user_id)
);
create table public.platform_admins (user_id uuid primary key references auth.users);
create table public.branches (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references public.gyms,
  name text not null,
  unique (gym_id,id)
);
create table public.members (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references public.gyms,
  name text not null check (char_length(trim(name)) between 2 and 100),
  phone text not null default '',
  user_id uuid,
  trainer_id uuid,
  status text not null default 'active' check (status in ('active','suspended','archived')),
  schedule int[] not null default '{1,2,3,4,5,6}' check (schedule <@ array[0,1,2,3,4,5,6]),
  leaderboard boolean not null default false,
  created_at timestamptz not null default now(),
  unique (gym_id,id),
  unique (gym_id,user_id),
  foreign key (gym_id,user_id) references public.gym_users,
  foreign key (gym_id,trainer_id) references public.gym_users
);
create table public.membership_plans (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references public.gyms,
  name text not null check (char_length(trim(name)) between 2 and 100),
  days int not null check (days between 1 and 3650),
  price int not null check (price >= 0),
  active boolean not null default true,
  unique (gym_id,id)
);
create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null,
  member_id uuid not null,
  plan_id uuid not null,
  starts date not null,
  ends date not null check (ends >= starts),
  amount int not null check (amount >= 0),
  unique (gym_id,member_id,id),
  foreign key (gym_id,member_id) references public.members (gym_id,id),
  foreign key (gym_id,plan_id) references public.membership_plans (gym_id,id)
);
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null,
  member_id uuid not null,
  membership_id uuid not null,
  amount int not null check (amount > 0),
  method text not null check (method in ('cash','upi')),
  recorded_by uuid not null references auth.users,
  created_at timestamptz not null default now(),
  foreign key (gym_id,member_id,membership_id) references public.memberships (gym_id,member_id,id)
);
create table public.expenses (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null references public.gyms,
  description text not null check (char_length(trim(description)) between 2 and 200),
  amount int not null check (amount > 0), created_at timestamptz not null default now()
);
create table public.gym_holidays (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null references public.gyms,
  starts date not null, ends date not null check (ends >= starts), reason text not null
);
create table public.membership_freezes (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null, member_id uuid not null,
  starts date not null, ends date not null check (ends >= starts), protects_streak boolean not null default true,
  foreign key (gym_id,member_id) references public.members (gym_id,id)
);
create table public.attendance (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null, member_id uuid not null,
  branch_id uuid not null, attendance_date date not null, recorded_at timestamptz not null default now(),
  source text not null check (source in ('qr','manual')), recorded_by uuid not null references auth.users,
  foreign key (gym_id,member_id) references public.members (gym_id,id),
  foreign key (gym_id,branch_id) references public.branches (gym_id,id),
  unique (gym_id,member_id,attendance_date)
);
create table public.qr_sessions (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null, branch_id uuid not null,
  expires_at timestamptz not null, issuer uuid not null references auth.users,
  foreign key (gym_id,branch_id) references public.branches (gym_id,id)
);
create table public.qr_attempts (
  user_id uuid primary key references auth.users, window_start timestamptz not null, attempts int not null
);
create table public.member_achievements (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null, member_id uuid not null,
  milestone int not null check (milestone in (3,7,15,30,100,365)), unlocked_at timestamptz not null default now(),
  unique (gym_id,member_id,milestone), foreign key (gym_id,member_id) references public.members (gym_id,id)
);
create table public.notifications (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null, member_id uuid not null,
  message text not null, created_at timestamptz not null default now(),
  foreign key (gym_id,member_id) references public.members (gym_id,id)
);
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null references public.gyms,
  actor uuid not null references auth.users, action text not null, subject uuid not null,
  created_at timestamptz not null default now()
);
create table public.activation_codes (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null references public.gyms,
  role text not null check (role in ('reception','trainer','member')), email text not null,
  member_id uuid, expires_at timestamptz not null default now() + interval '1 day',
  foreign key (gym_id,member_id) references public.members (gym_id,id),
  check ((role = 'member') = (member_id is not null))
);
create table public.coaching_plans (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null, member_id uuid not null,
  kind text not null check (kind in ('workout','diet','progress')),
  title text not null check (char_length(trim(title)) between 2 and 100),
  content text not null check (char_length(trim(content)) between 1 and 5000),
  created_at timestamptz not null default now(),
  foreign key (gym_id,member_id) references public.members (gym_id,id)
);
create table public.saas_subscriptions (
  gym_id uuid primary key references public.gyms, plan text not null check (plan in ('Starter','Pro','Business')),
  status text not null default 'trial' check (status in ('trial','active','expired','suspended')),
  trial_ends timestamptz not null default now() + interval '14 days',
  member_limit int not null check (member_limit > 0)
);
create table public.enquiries (
  id uuid primary key default gen_random_uuid(), name text not null check (char_length(trim(name)) between 2 and 100),
  email text not null check (char_length(email) between 5 and 254 and email like '%_@_%._%'),
  message text not null check (char_length(trim(message)) between 10 and 2000),
  created_at timestamptz not null default now()
);

create function public.gym_role(g uuid) returns text
language sql stable security definer set search_path = '' as $$
  select role from public.gym_users where gym_id = g and user_id = auth.uid()
$$;
create function public.is_platform_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.platform_admins where user_id = auth.uid())
$$;
create function public.can_see_member(g uuid,m uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.members where gym_id = g and id = m and (
    public.gym_role(g) in ('owner','reception') or user_id = auth.uid()
    or (public.gym_role(g) = 'trainer' and trainer_id = auth.uid())))
$$;
create function public.can_see_finance(g uuid,m uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select public.gym_role(g) in ('owner','reception')
    or exists(select 1 from public.members where gym_id = g and id = m and user_id = auth.uid())
$$;
do $$
declare t text;
begin
  foreach t in array array['gyms','gym_users','platform_admins','branches','members','membership_plans','memberships',
    'payments','expenses','gym_holidays','membership_freezes','attendance','qr_sessions','qr_attempts',
    'member_achievements','notifications','audit_logs','activation_codes','coaching_plans','saas_subscriptions','enquiries']
  loop
    execute format('alter table public.%I enable row level security',t);
    execute format('revoke all on public.%I from public, anon, authenticated',t);
  end loop;
end $$;
grant select on public.gyms,public.gym_users,public.branches,public.members,public.membership_plans,public.memberships,
 public.payments,public.expenses,public.gym_holidays,public.membership_freezes,public.attendance,public.member_achievements,
 public.notifications,public.audit_logs,public.coaching_plans,public.saas_subscriptions to authenticated;
grant insert,update on public.membership_plans to authenticated;
grant insert on public.expenses,public.gym_holidays,public.membership_freezes,public.coaching_plans to authenticated;
create policy gym_read on public.gyms for select to authenticated using (public.gym_role(id) is not null or public.is_platform_admin());
create policy affiliation_read on public.gym_users for select to authenticated using (user_id = auth.uid() or public.gym_role(gym_id) = 'owner');
create policy branch_read on public.branches for select to authenticated using (public.gym_role(gym_id) is not null);
create policy member_read on public.members for select to authenticated using (public.can_see_member(gym_id,id));
create policy plan_read on public.membership_plans for select to authenticated using (public.gym_role(gym_id) is not null);
create policy plan_add on public.membership_plans for insert to authenticated with check (public.gym_role(gym_id) = 'owner');
create policy plan_update on public.membership_plans for update to authenticated using (public.gym_role(gym_id) = 'owner') with check (public.gym_role(gym_id) = 'owner');
create policy membership_read on public.memberships for select to authenticated using (public.can_see_finance(gym_id,member_id));
create policy payment_read on public.payments for select to authenticated using (public.can_see_finance(gym_id,member_id));
create policy expense_read on public.expenses for select to authenticated using (public.gym_role(gym_id) = 'owner');
create policy expense_add on public.expenses for insert to authenticated with check (public.gym_role(gym_id) = 'owner');
create policy holidays_read on public.gym_holidays for select to authenticated using (public.gym_role(gym_id) is not null);
create policy holidays_add on public.gym_holidays for insert to authenticated with check (public.gym_role(gym_id) = 'owner');
create policy freeze_read on public.membership_freezes for select to authenticated using (public.can_see_member(gym_id,member_id));
create policy freeze_add on public.membership_freezes for insert to authenticated with check (public.gym_role(gym_id) = 'owner');
create policy attendance_read on public.attendance for select to authenticated using (public.can_see_member(gym_id,member_id));
create policy achievements_read on public.member_achievements for select to authenticated using (public.can_see_member(gym_id,member_id));
create policy notifications_read on public.notifications for select to authenticated using (member_id in (
  select id from public.members where user_id = auth.uid() and gym_id = notifications.gym_id));
create policy audit_read on public.audit_logs for select to authenticated using (public.gym_role(gym_id) = 'owner');
create policy coaching_read on public.coaching_plans for select to authenticated using (public.can_see_member(gym_id,member_id) and public.gym_role(gym_id) <> 'reception');
create policy coaching_add on public.coaching_plans for insert to authenticated with check (
  public.gym_role(gym_id) in ('owner','trainer') and public.can_see_member(gym_id,member_id));
create policy subscription_read on public.saas_subscriptions for select to authenticated using (public.gym_role(gym_id) = 'owner' or public.is_platform_admin());
create index members_name on public.members (gym_id,lower(name));
create index memberships_member on public.memberships (gym_id,member_id,ends);
create index payments_date on public.payments (gym_id,created_at);
create index attendance_date on public.attendance (gym_id,attendance_date);
create index qr_expiry on public.qr_sessions (expires_at);
