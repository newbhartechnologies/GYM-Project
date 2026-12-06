create table public.rewards (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references public.gyms,
  title text not null check (length(trim(title)) between 2 and 120),
  description text not null check (length(trim(description)) between 4 and 300),
  milestone int not null check (milestone in (3,7,15,30,100,365)),
  active boolean not null default true,
  unique(gym_id,id)
);
create table public.reward_redemptions (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null,
  reward_id uuid not null,
  member_id uuid not null,
  redeemed_at timestamptz not null default now(),
  fulfilled_at timestamptz,
  foreign key (gym_id,reward_id) references public.rewards(gym_id,id),
  foreign key (gym_id,member_id) references public.members(gym_id,id),
  unique (gym_id,reward_id,member_id)
);
alter table public.rewards enable row level security;
alter table public.reward_redemptions enable row level security;
revoke all on public.rewards,public.reward_redemptions from public,anon,authenticated;
grant select on public.rewards,public.reward_redemptions to authenticated;
grant insert(gym_id,title,description,milestone) on public.rewards to authenticated;
grant update(active) on public.rewards to authenticated;
create policy reward_read on public.rewards for select to authenticated using (
  public.gym_role(gym_id)='owner' or
  (public.gym_role(gym_id)='member' and (active or exists(
    select 1 from public.reward_redemptions r where r.gym_id=rewards.gym_id and r.reward_id=rewards.id)))
);
create policy reward_create on public.rewards for insert to authenticated with check (public.gym_role(gym_id)='owner');
create policy reward_update on public.rewards for update to authenticated using (public.gym_role(gym_id)='owner') with check (public.gym_role(gym_id)='owner');
create policy redemptions_read on public.reward_redemptions for select to authenticated using (
  public.gym_role(gym_id)='owner' or (public.gym_role(gym_id)='member' and public.can_see_member(gym_id,member_id))
);
create trigger require_active_workspace before insert or update on public.rewards for each row execute function public.check_gym_write_access();
create trigger require_active_workspace before insert or update on public.reward_redemptions for each row execute function public.check_gym_write_access();

create function public.redeem_reward(g uuid,r uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare m uuid; achievement int; request uuid;
begin
  if public.gym_role(g) is distinct from 'member' then raise exception 'Member access required.'; end if;
  select id into m from public.members where gym_id=g and user_id=auth.uid() and status='active' for update;
  select id into request from public.reward_redemptions where gym_id=g and reward_id=r and member_id=m;
  if request is not null then return request; end if;
  select milestone into achievement from public.rewards where gym_id=g and id=r and active for share;
  if not exists(select 1 from public.member_achievements where gym_id=g and member_id=m and milestone=achievement) then
    raise exception 'This reward is unavailable for your current achievements.';
  end if;
  insert into public.reward_redemptions(gym_id,reward_id,member_id) values(g,r,m) returning id into request;
  insert into public.notifications(gym_id,member_id,message) values(g,m,'Reward requested. Your gym will confirm fulfillment.');
  return request;
end $$;

create function public.fulfill_reward(g uuid,r uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare m uuid; needed int;
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  select redemption.member_id,reward.milestone into m,needed
    from public.reward_redemptions redemption join public.rewards reward on (reward.gym_id,reward.id)=(redemption.gym_id,redemption.reward_id)
    where redemption.gym_id=g and redemption.id=r for update of redemption;
  if not exists(select 1 from public.member_achievements where gym_id=g and member_id=m and milestone=needed) then
    raise exception 'This reward request no longer has an eligible achievement.';
  end if;
  update public.reward_redemptions set fulfilled_at=now() where gym_id=g and id=r and fulfilled_at is null;
  if not found then return; end if;
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'reward.fulfilled',r);
  insert into public.notifications(gym_id,member_id,message) values(g,m,'Your gym marked your reward as fulfilled.');
end $$;
revoke execute on function public.redeem_reward(uuid,uuid),public.fulfill_reward(uuid,uuid) from public,anon,authenticated;
grant execute on function public.redeem_reward(uuid,uuid),public.fulfill_reward(uuid,uuid) to authenticated;
