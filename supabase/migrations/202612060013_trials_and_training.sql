alter table public.club_enquiries drop constraint club_enquiries_topic_check;
alter table public.club_enquiries add constraint club_enquiries_topic_check
  check (topic in ('contact','visit','training','membership','trial'));
alter table public.club_enquiries add column follow_up date;
grant update(follow_up) on public.club_enquiries to authenticated;

create function public.save_smart_club_website(g uuid,content jsonb,publish boolean) returns void
language plpgsql security definer set search_path='' as $$
declare enabled jsonb:=coalesce(content->'trialEnabled','false'::jsonb);
begin
  if jsonb_typeof(enabled)<>'boolean' then raise exception 'Invalid trial setting.'; end if;
  perform public.save_transformation_website(g,content-'trialEnabled',publish);
  update public.club_website set draft=draft||jsonb_build_object('trialEnabled',enabled),
    published=case when publish then published||jsonb_build_object('trialEnabled',enabled) else published end where gym_id=g;
end $$;

create function public.verify_trial_availability() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.topic='trial' and not exists(select 1 from public.club_website where gym_id=new.gym_id and published->'trialEnabled'='true'::jsonb)
  then raise exception 'Free trial requests are currently unavailable.'; end if;
  return new;
end $$;
create trigger verify_trial_availability before insert on public.club_enquiries
  for each row execute function public.verify_trial_availability();

alter table public.coaching_plans add column workout_day int check(workout_day between 0 and 6),
  add column exercise_items jsonb not null default '[]'
    check (jsonb_typeof(exercise_items)='array' and jsonb_array_length(exercise_items)<=30 and octet_length(exercise_items::text)<40000),
  add constraint coaching_plan_gym_member_key unique (gym_id,member_id,id),
  add constraint coaching_workout_fields check (kind='workout' or (workout_day is null and exercise_items='[]'::jsonb));

create function public.verify_workout_items() returns trigger
language plpgsql set search_path='' as $$
declare item jsonb;
begin
  for item in select * from jsonb_array_elements(new.exercise_items) loop
    if jsonb_typeof(item)<>'object' or jsonb_typeof(item->'name') is distinct from 'string'
      or length(trim(item->>'name')) not between 1 and 120
      or (item->>'media' is not null and item->>'media'<>'' and item->>'media' !~ '^https://')
      then raise exception 'Enter a valid exercise name and HTTPS media URL.'; end if;
  end loop;
  return new;
end $$;
create trigger verify_workout_items before insert or update of exercise_items on public.coaching_plans
  for each row execute function public.verify_workout_items();

create table public.workout_completions (
  id uuid primary key default gen_random_uuid(),gym_id uuid not null,member_id uuid not null,
  plan_id uuid not null,completed_on date not null,created_at timestamptz not null default now(),
  unique(gym_id,member_id,plan_id,completed_on),
  foreign key (gym_id,member_id,plan_id) references public.coaching_plans(gym_id,member_id,id)
);
alter table public.workout_completions enable row level security;
revoke all on public.workout_completions from public,anon,authenticated;
grant select on public.workout_completions to authenticated;
create policy workout_completion_read on public.workout_completions for select to authenticated using (
  public.gym_role(gym_id) in ('owner','trainer','member') and public.can_see_member(gym_id,member_id));

create function public.complete_workout(g uuid,plan uuid) returns boolean
language plpgsql security definer set search_path='' as $$
declare m uuid; today date; weekday int;
begin
  if public.gym_role(g) is distinct from 'member' then raise exception 'Member access required.'; end if;
  select p.member_id,p.workout_day into m,weekday from public.coaching_plans p join public.members mb
    on (mb.gym_id,mb.id)=(p.gym_id,p.member_id)
    where p.gym_id=g and p.id=plan and p.kind='workout' and mb.user_id=auth.uid() and mb.status='active';
  if m is null then raise exception 'Assigned workout unavailable.'; end if;
  select (now() at time zone timezone)::date into today from public.gyms where id=g;
  if weekday is not null and weekday<>extract(dow from today)::int then raise exception 'This workout is scheduled for another day.'; end if;
  insert into public.workout_completions(gym_id,member_id,plan_id,completed_on)
    values(g,m,plan,today) on conflict do nothing;
  return found;
end $$;

create table public.training_sessions (
  id uuid primary key default gen_random_uuid(),gym_id uuid not null,
  member_id uuid not null,trainer_id uuid not null,
  starts_at timestamptz not null,duration_minutes int not null check(duration_minutes between 15 and 180),
  status text not null default 'scheduled' check(status in ('scheduled','completed','cancelled')),
  note text not null default '' check(length(note)<=500),
  foreign key(gym_id,member_id) references public.members(gym_id,id),
  foreign key(gym_id,trainer_id) references public.gym_users(gym_id,user_id)
);
create index training_sessions_schedule on public.training_sessions(gym_id,trainer_id,starts_at);
alter table public.training_sessions enable row level security;
revoke all on public.training_sessions from public,anon,authenticated;
grant select on public.training_sessions to authenticated;
create policy training_session_read on public.training_sessions for select to authenticated using (
  public.gym_role(gym_id)='owner' or
  (public.gym_role(gym_id)='trainer' and trainer_id=auth.uid() and public.can_see_member(gym_id,member_id)) or
  (public.gym_role(gym_id)='member' and public.can_see_member(gym_id,member_id)));

create function public.schedule_training(g uuid,m uuid,start_time timestamptz,duration int,notes text) returns uuid
language plpgsql security definer set search_path='' as $$
declare trainer uuid; session_id uuid; caller text;
begin
  caller:=public.gym_role(g);
  if coalesce(caller,'') not in ('owner','trainer') then raise exception 'Coaching access required.'; end if;
  if start_time is null or start_time<now() or start_time>now()+interval '1 year' or duration is null or duration not between 15 and 180 then
    raise exception 'Choose a future time and a duration between 15 and 180 minutes.';
  end if;
  select mb.trainer_id into trainer from public.members mb join public.gym_users gu
    on (gu.gym_id,gu.user_id)=(mb.gym_id,mb.trainer_id)
    where mb.gym_id=g and mb.id=m and mb.status='active' and gu.role='trainer' and gu.suspended_at is null for update of mb;
  if trainer is null or (caller='trainer' and trainer<>auth.uid()) then raise exception 'Active trainer assignment required.'; end if;
  perform pg_advisory_xact_lock(hashtextextended(g::text||trainer::text,23));
  if exists(select 1 from public.training_sessions s where s.gym_id=g and s.status='scheduled'
    and (s.trainer_id=trainer or s.member_id=m) and s.starts_at<start_time+make_interval(mins=>duration)
    and s.starts_at+make_interval(mins=>s.duration_minutes)>start_time) then raise exception 'This session overlaps an existing booking.'; end if;
  insert into public.training_sessions(gym_id,member_id,trainer_id,starts_at,duration_minutes,note)
    values(g,m,trainer,start_time,duration,coalesce(trim(notes),'')) returning id into session_id;
  insert into public.notifications(gym_id,member_id,message) values(g,m,'A personal training session was scheduled. See Coaching for the details.');
  return session_id;
end $$;

create function public.set_training_status(g uuid,booking uuid,next_status text) returns void
language plpgsql security definer set search_path='' as $$
declare m uuid;
begin
  if next_status not in ('cancelled','completed') or next_status is null then raise exception 'Invalid session status.'; end if;
  update public.training_sessions s set status=next_status
    where s.gym_id=g and s.id=booking and s.status='scheduled'
    and (next_status='cancelled' or s.starts_at<=now())
    and (public.gym_role(g)='owner' or (public.gym_role(g)='trainer' and s.trainer_id=auth.uid()
      and public.can_see_member(g,s.member_id)))
    returning member_id into m;
  if m is null then raise exception 'No eligible session found.'; end if;
  if next_status='cancelled' then
    insert into public.notifications(gym_id,member_id,message) values(g,m,'A personal training session was cancelled.');
  end if;
end $$;

create function public.schedule_training_local(g uuid,m uuid,start_local timestamp,duration int,notes text) returns uuid
language sql security definer set search_path='' as $$
  select public.schedule_training(g,m,start_local at time zone timezone,duration,notes) from public.gyms where id=g
$$;

create trigger training_session_write_access before insert or update on public.training_sessions
  for each row execute function public.check_gym_write_access();
create trigger workout_completion_write_access before insert on public.workout_completions
  for each row execute function public.check_gym_write_access();
revoke execute on function public.verify_trial_availability(),public.verify_workout_items(),public.save_smart_club_website(uuid,jsonb,boolean),
 public.complete_workout(uuid,uuid),public.schedule_training(uuid,uuid,timestamptz,int,text),public.set_training_status(uuid,uuid,text) from public,anon,authenticated;
grant execute on function public.save_smart_club_website(uuid,jsonb,boolean),public.complete_workout(uuid,uuid),
 public.schedule_training(uuid,uuid,timestamptz,int,text),public.set_training_status(uuid,uuid,text) to authenticated;
revoke execute on function public.schedule_training_local(uuid,uuid,timestamp,int,text) from public,anon,authenticated;
grant execute on function public.schedule_training_local(uuid,uuid,timestamp,int,text) to authenticated;
