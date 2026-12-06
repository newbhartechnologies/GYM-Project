alter table public.gym_users add column suspended_at timestamptz;
alter table public.branches add column address text not null default '' check (length(address)<=300),
 add column phone text not null default '' check(length(phone)<=30),
 add column opens time, add column closes time;
alter table public.audit_logs add column prior jsonb, add column updated jsonb;

create or replace function public.gym_role(g uuid) returns text
language sql stable security definer set search_path='' as $$
  select role from public.gym_users where gym_id=g and user_id=auth.uid() and suspended_at is null
$$;

create function public.set_staff_suspension(g uuid,staff uuid,suspend boolean) returns void
language plpgsql security definer set search_path='' as $$
declare changed uuid;
begin
  if public.gym_role(g) is distinct from 'owner' or suspend is null then raise exception 'Owner access required.'; end if;
  update public.gym_users set suspended_at=case when suspend then now() else null end
    where gym_id=g and user_id=staff and role in ('reception','trainer')
    and (suspended_at is null)=suspend returning user_id into changed;
  if changed is null then raise exception 'No applicable staff account found.'; end if;
  insert into public.audit_logs(gym_id,actor,action,subject)
    values(g,auth.uid(),case when suspend then 'staff.suspended' else 'staff.reactivated' end,staff);
end $$;

create function public.update_branch(g uuid,b uuid,n text,address_text text,phone_text text,opens_at time,closes_at time)
returns void language plpgsql security definer set search_path='' as $$
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  if n is null or length(trim(n)) not between 2 and 100 then raise exception 'Enter a branch name.'; end if;
  update public.branches set name=trim(n),address=coalesce(address_text,''),phone=coalesce(phone_text,''),opens=opens_at,closes=closes_at
    where gym_id=g and id=b;
  if not found then raise exception 'Branch unavailable.'; end if;
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'branch.updated',b);
end $$;

create table public.member_card_tokens (
  token uuid primary key default gen_random_uuid(),
  gym_id uuid not null, member_id uuid not null,
  expires_at timestamptz not null,
  foreign key (gym_id,member_id) references public.members(gym_id,id),
  unique (gym_id,member_id)
);
alter table public.member_card_tokens enable row level security;
revoke all on public.member_card_tokens from public,anon,authenticated;

create function public.issue_member_card(g uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare m uuid; card public.member_card_tokens;
begin
  if public.gym_role(g) is distinct from 'member' then raise exception 'Member access required.'; end if;
  select id into m from public.members where gym_id=g and user_id=auth.uid() and status='active' for update;
  if m is null then raise exception 'Active member record required.'; end if;
  select * into card from public.member_card_tokens where gym_id=g and member_id=m;
  if card.token is null or card.expires_at<=now()+interval '10 seconds' then
    insert into public.member_card_tokens(gym_id,member_id,expires_at)
      values(g,m,now()+interval '60 seconds')
      on conflict(gym_id,member_id) do update set token=excluded.token,expires_at=excluded.expires_at
      returning * into card;
  end if;
  return jsonb_build_object('token',card.token,'expires_at',card.expires_at);
end $$;

create function public.check_in_member_card(g uuid,b uuid,card_token uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare m uuid;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Staff access required.'; end if;
  select member_id into m from public.member_card_tokens where gym_id=g and token=card_token and expires_at>now();
  if m is null then return jsonb_build_object('error','Invalid or expired member ID. Ask the member to refresh their card.'); end if;
  return public.check_in(g,m,b,null);
end $$;

create or replace function public.correct_attendance(g uuid,visit uuid,reason text) returns void
language plpgsql security definer set search_path='' as $$
declare original public.attendance; stats record;
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  if reason is null or length(trim(reason)) not between 4 and 300 then raise exception 'Provide a correction reason.'; end if;
  select * into original from public.attendance where gym_id=g and id=visit;
  if not found then raise exception 'Attendance entry unavailable.'; end if;
  perform 1 from public.members where gym_id=g and id=original.member_id for update;
  delete from public.attendance where gym_id=g and id=visit returning * into original;
  if not found then raise exception 'Attendance entry unavailable.'; end if;
  select * into stats from public.streak_totals(g,original.member_id);
  update public.attendance_streaks set longest_streak=stats.longest_streak where gym_id=g and member_id=original.member_id;
  delete from public.member_achievements where gym_id=g and member_id=original.member_id and milestone>stats.longest_streak;
  insert into public.audit_logs(gym_id,actor,action,subject,prior,updated)
    values(g,auth.uid(),'attendance.corrected: '||trim(reason),visit,to_jsonb(original),
      jsonb_build_object('attendance',null,'streak',to_jsonb(stats)));
end $$;

revoke execute on function public.set_staff_suspension(uuid,uuid,boolean),public.update_branch(uuid,uuid,text,text,text,time,time),
 public.issue_member_card(uuid),public.check_in_member_card(uuid,uuid,uuid) from public,anon,authenticated;
grant execute on function public.set_staff_suspension(uuid,uuid,boolean),public.update_branch(uuid,uuid,text,text,text,time,time),
 public.issue_member_card(uuid),public.check_in_member_card(uuid,uuid,uuid) to authenticated;
