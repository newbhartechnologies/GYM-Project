alter table public.gyms add column reminder_days int not null default 7 check (reminder_days between 0 and 30);
alter table public.members add column renewal_reminders boolean not null default true;
alter table public.notifications add column delivery_key text;
alter table public.notifications add unique (gym_id,member_id,delivery_key);

create or replace function public.check_gym_write_access() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_table_name='members' and tg_op='UPDATE'
    and (to_jsonb(new)-'renewal_reminders')=(to_jsonb(old)-'renewal_reminders') then
    return new;
  end if;
  if not exists(select 1 from public.saas_subscriptions where gym_id=new.gym_id
    and (status='active' or (status='trial' and trial_ends>now()))) then raise exception 'Gym workspace subscription is inactive.'; end if;
  return new;
end $$;

create function public.set_renewal_reminders(g uuid,enabled boolean) returns void
language sql security definer set search_path = '' as $$
  update public.members set renewal_reminders=enabled where gym_id=g and user_id=auth.uid() and public.gym_role(g)='member'
$$;
create function public.configure_reminders(g uuid,days int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  update public.gyms set reminder_days=days where id=g;
end $$;
create function public.enqueue_renewal_reminders() returns bigint
language sql security definer set search_path = '' as $$
  with candidates as (
    select m.id,m.gym_id,g.name,g.reminder_days,(now() at time zone g.timezone)::date as today,max(ms.ends) as expiry
    from public.members m join public.gyms g on g.id=m.gym_id
    join public.saas_subscriptions s on s.gym_id=g.id
    join public.memberships ms on (ms.gym_id,ms.member_id)=(m.gym_id,m.id)
    where m.status='active' and m.user_id is not null and m.renewal_reminders
      and (s.status='active' or (s.status='trial' and s.trial_ends>now()))
    group by m.id,m.gym_id,g.name,g.reminder_days,g.timezone
  ), delivered as (
    insert into public.notifications(gym_id,member_id,message,delivery_key)
    select gym_id,id,
      case when expiry<today then 'Your membership at '||name||' expired on '||expiry::text||'.'
      else 'Your membership at '||name||' expires on '||expiry::text||'.' end,
      case when expiry<today then 'expired:' else 'renewal:' end||expiry::text
    from candidates
    where expiry between today and today+reminder_days or expiry=today-1
    on conflict (gym_id,member_id,delivery_key) do nothing returning id
  )
  select count(*) from delivered
$$;
revoke execute on function public.set_renewal_reminders(uuid,boolean),public.configure_reminders(uuid,int),
 public.enqueue_renewal_reminders() from public,anon,authenticated;
grant execute on function public.set_renewal_reminders(uuid,boolean),public.configure_reminders(uuid,int) to authenticated;
grant execute on function public.enqueue_renewal_reminders() to service_role;
