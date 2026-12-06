create table public.attendance_streaks (
  gym_id uuid not null,
  member_id uuid not null,
  longest_streak int not null check (longest_streak >= 0),
  primary key (gym_id,member_id),
  foreign key (gym_id,member_id) references public.members (gym_id,id)
);
alter table public.attendance_streaks enable row level security;
revoke all on public.attendance_streaks from public,anon,authenticated;

create function public.preserve_longest_streak() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.attendance_streaks(gym_id,member_id,longest_streak)
  select new.gym_id,new.member_id,stats.longest_streak from public.streak_totals(new.gym_id,new.member_id) stats
  on conflict (gym_id,member_id) do update set longest_streak=greatest(
    public.attendance_streaks.longest_streak,excluded.longest_streak);
  return null;
end $$;
revoke execute on function public.preserve_longest_streak() from public,anon,authenticated;
create trigger preserve_streak after insert on public.attendance for each row execute function public.preserve_longest_streak();

create or replace function public.member_streak(g uuid,m uuid)
returns table(current_streak int,longest_streak int,total int)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.can_see_member(g,m) then raise exception 'Access denied.'; end if;
  return query select derived.current_streak,greatest(derived.longest_streak,saved.longest_streak),derived.total
    from public.streak_totals(g,m) derived
    left join public.attendance_streaks saved on saved.gym_id=g and saved.member_id=m;
end $$;

create function public.correct_attendance(g uuid,visit uuid,reason text) returns void
language plpgsql security definer set search_path = '' as $$
declare m uuid; stats record;
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  if reason is null or length(trim(reason)) not between 4 and 300 then raise exception 'Provide a correction reason.'; end if;
  select member_id into m from public.attendance where gym_id=g and id=visit;
  if m is null then raise exception 'Attendance entry unavailable.'; end if;
  perform 1 from public.members where gym_id=g and id=m for update;
  delete from public.attendance where gym_id=g and id=visit;
  if not found then raise exception 'Attendance entry unavailable.'; end if;
  select * into stats from public.streak_totals(g,m);
  update public.attendance_streaks set longest_streak=stats.longest_streak where gym_id=g and member_id=m;
  delete from public.member_achievements where gym_id=g and member_id=m and milestone>stats.longest_streak;
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'attendance.corrected: '||trim(reason),visit);
end $$;
revoke execute on function public.correct_attendance(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.correct_attendance(uuid,uuid,text) to authenticated;
