create function public.add_branch(g uuid,n text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare allowance int; branch uuid;
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  if n is null or length(trim(n)) not between 2 and 100 then raise exception 'Enter a branch name.'; end if;
  select p.branch_limit into allowance from public.saas_subscriptions s join public.saas_plans p on s.plan=p.name
    where s.gym_id=g and (s.status='active' or (s.status='trial' and s.trial_ends>now())) for update of s;
  if allowance is null then raise exception 'Gym workspace subscription is inactive.'; end if;
  if (select count(*) from public.branches where gym_id=g) >= allowance then raise exception 'Branch allowance reached.'; end if;
  if exists(select 1 from public.branches where gym_id=g and lower(name)=lower(trim(n))) then
    raise exception 'This branch name is already in use.';
  end if;
  insert into public.branches(gym_id,name) values(g,trim(n)) returning id into branch;
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'branch.created',branch);
  return branch;
end $$;
revoke execute on function public.add_branch(uuid,text) from public,anon,authenticated;
grant execute on function public.add_branch(uuid,text) to authenticated;
