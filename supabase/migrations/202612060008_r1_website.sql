alter table public.membership_plans add column public_description text not null default ''
  check (length(public_description) <= 1200);
alter table public.membership_plans add column public_visible boolean not null default false;

create table public.club_site_provisioners (
  user_id uuid primary key references auth.users
);
alter table public.club_site_provisioners enable row level security;
revoke all on public.club_site_provisioners from public,anon,authenticated;
create function public.protect_r1_slug() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.slug='r1-fitness-club' and auth.uid() is not null
    and not exists(select 1 from public.club_site_provisioners where user_id=auth.uid()) then
    raise exception 'An authorized club provisioner must activate the R1 website.';
  end if;
  return new;
end $$;
revoke execute on function public.protect_r1_slug() from public,anon,authenticated;
create trigger protect_r1_slug before insert or update of slug on public.gyms
  for each row execute function public.protect_r1_slug();

create table public.club_website (
  gym_id uuid primary key references public.gyms,
  draft jsonb not null default '{}' check (jsonb_typeof(draft)='object' and octet_length(draft::text)<100000),
  published jsonb not null default '{}' check (jsonb_typeof(published)='object' and octet_length(published::text)<100000),
  published_at timestamptz
);
create table public.club_admissions (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references public.gyms,
  plan_id uuid not null,
  name text not null check (length(trim(name)) between 2 and 100),
  email text not null check (length(email) between 5 and 254 and email like '%_@_%._%'),
  phone text not null check (length(phone) between 7 and 30),
  joining_date date not null,
  method text not null check (method in ('cash','upi')),
  quoted_amount int not null check (quoted_amount>=0),
  status text not null default 'pending' check (status in ('pending','approved','declined')),
  member_id uuid,
  membership_id uuid,
  invitation_id uuid,
  created_at timestamptz not null default now(),
  foreign key (gym_id,plan_id) references public.membership_plans(gym_id,id),
  foreign key (gym_id,member_id,membership_id) references public.memberships(gym_id,member_id,id)
);
create unique index club_admissions_pending on public.club_admissions(gym_id,email) where status='pending';
create table public.club_enquiries (
  id uuid primary key default gen_random_uuid(),
  gym_id uuid not null references public.gyms,
  name text not null check (length(trim(name)) between 2 and 100),
  email text not null check (length(email) between 5 and 254 and email like '%_@_%._%'),
  topic text not null check (topic in ('contact','visit','training','membership')),
  message text not null check (length(trim(message)) between 10 and 2000),
  status text not null default 'new' check (status in ('new','followed_up')),
  created_at timestamptz not null default now()
);
alter table public.club_website enable row level security;
alter table public.club_admissions enable row level security;
alter table public.club_enquiries enable row level security;
revoke all on public.club_website,public.club_admissions,public.club_enquiries from public,anon,authenticated;
grant select on public.club_website,public.club_admissions,public.club_enquiries to authenticated;
grant update(status) on public.club_enquiries to authenticated;
create policy club_website_owner on public.club_website for select to authenticated using (public.gym_role(gym_id)='owner');
create policy club_admissions_staff on public.club_admissions for select to authenticated using (public.gym_role(gym_id) in ('owner','reception'));
create policy club_enquiries_staff on public.club_enquiries for select to authenticated using (public.gym_role(gym_id) in ('owner','reception'));
create policy club_enquiries_follow_up on public.club_enquiries for update to authenticated
 using (public.gym_role(gym_id) in ('owner','reception')) with check (public.gym_role(gym_id) in ('owner','reception'));

create function public.get_r1_website() returns jsonb language sql stable security definer set search_path='' as $$
  select jsonb_build_object(
    'content',coalesce(w.published,'{}'::jsonb),
    'plans',coalesce((select jsonb_agg(jsonb_build_object('id',p.id,'name',p.name,'days',p.days,'price',p.price,'description',p.public_description) order by p.days,p.name)
      from public.membership_plans p where p.gym_id=g.id and p.active and p.public_visible),'[]'::jsonb),
    'today',(now() at time zone g.timezone)::date)
  from public.gyms g left join public.club_website w on w.gym_id=g.id where g.slug='r1-fitness-club'
$$;

create function public.save_club_website(g uuid,content jsonb,publish boolean) returns void
language plpgsql security definer set search_path='' as $$
declare key text; value jsonb; entry jsonb; attribute text; detail jsonb;
begin
  if public.gym_role(g) is distinct from 'owner' then raise exception 'Owner access required.'; end if;
  if content is null or jsonb_typeof(content)<>'object' or publish is null then raise exception 'Invalid website content.'; end if;
  for key,value in select * from jsonb_each(content)
  loop
    if key in ('facilities','training','trainers','gallery','transformations','testimonials','offers') then
      if jsonb_typeof(value)<>'array' then raise exception 'Invalid website collection.'; end if;
      if jsonb_array_length(value)>100 then raise exception 'Website collections support up to 100 entries.'; end if;
      for entry in select * from jsonb_array_elements(value)
      loop
        if jsonb_typeof(entry)<>'object' or coalesce(length(trim(entry->>'title')),0)=0 or coalesce(length(trim(entry->>'description')),0)=0 then
          raise exception 'Each entry requires a title and description.';
        end if;
        for attribute,detail in select * from jsonb_each(entry)
        loop
          if attribute not in ('title','description','image','category') or jsonb_typeof(detail)<>'string' then
            raise exception 'Invalid website entry attribute.';
          end if;
          if attribute='image' and entry->>'image' not in ('') and entry->>'image' !~ '^https://' then
            raise exception 'Use an HTTPS image URL.';
          end if;
        end loop;
      end loop;
    elsif key in ('headline','heroDescription','heroImage','heroVideo','logo','about','address','phone','whatsapp','hours','map','instagram','facebook','announcement','seoDescription','ogImage','terms') then
      if jsonb_typeof(value)<>'string' or length(content->>key)>3000 then raise exception 'Invalid website text.'; end if;
      if key in ('heroImage','heroVideo','logo','map','instagram','facebook','ogImage') and content->>key<>'' and content->>key !~ '^https://' then
        raise exception 'Use an HTTPS media or website URL.';
      end if;
    else raise exception 'Unknown website field.';
    end if;
  end loop;
  insert into public.club_website(gym_id,draft,published,published_at)
  values(g,content,case when publish then content else '{}'::jsonb end,case when publish then now() end)
  on conflict(gym_id) do update set draft=excluded.draft,
    published=case when publish then excluded.published else public.club_website.published end,
    published_at=case when publish then now() else public.club_website.published_at end;
end $$;

create function public.submit_r1_admission(p uuid,n text,e text,ph text,j date,method text,terms boolean) returns uuid
language plpgsql security definer set search_path='' as $$
declare g uuid; today date; amount int; reference uuid;
begin
  select id,(now() at time zone timezone)::date into g,today from public.gyms where slug='r1-fitness-club';
  if g is null or terms is distinct from true or j is null or j not between today and today+90 then
    raise exception 'Review the membership terms and select an available joining date.';
  end if;
  select price into amount from public.membership_plans where gym_id=g and id=p and active and public_visible;
  if amount is null then raise exception 'Select a published membership plan.'; end if;
  insert into public.club_admissions(gym_id,plan_id,name,email,phone,joining_date,method,quoted_amount)
    values(g,p,trim(n),lower(trim(e)),trim(ph),j,method,amount) returning id into reference;
  return reference;
exception when unique_violation then
  raise exception 'An application for this email is already awaiting review.';
end $$;

create function public.submit_r1_enquiry(n text,e text,topic text,msg text) returns void
language plpgsql security definer set search_path='' as $$
declare g uuid;
begin
  select id into g from public.gyms where slug='r1-fitness-club';
  if g is null then raise exception 'Online enquiries are temporarily unavailable.'; end if;
  perform pg_advisory_xact_lock(hashtextextended(lower(trim(e)),0));
  if (select count(*) from public.club_enquiries where gym_id=g and email=lower(trim(e)) and created_at>now()-interval '1 hour')>=3 then
    raise exception 'Please wait before sending another enquiry.';
  end if;
  insert into public.club_enquiries(gym_id,name,email,topic,message) values(g,trim(n),lower(trim(e)),topic,trim(msg));
end $$;

create function public.review_club_admission(g uuid,application uuid,approve boolean) returns uuid
language plpgsql security definer set search_path='' as $$
declare app public.club_admissions; m uuid; term uuid; invite uuid; duration int; start_day date;
begin
  if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Staff access required.'; end if;
  select * into app from public.club_admissions where gym_id=g and id=application for update;
  if not found then raise exception 'Application unavailable.'; end if;
  if app.status='approved' and approve then return app.invitation_id; end if;
  if app.status<>'pending' then raise exception 'Application has already been reviewed.'; end if;
  if not approve then
    update public.club_admissions set status='declined' where id=application;
    insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'admission.declined',application);
    return null;
  end if;
  select days into duration from public.membership_plans where gym_id=g and id=app.plan_id and active;
  if duration is null then raise exception 'The selected membership plan is unavailable.'; end if;
  select greatest(app.joining_date,(now() at time zone timezone)::date) into start_day from public.gyms where id=g;
  m:=public.save_member(g,null,app.name,app.phone,'active',array[1,2,3,4,5,6]);
  insert into public.memberships(gym_id,member_id,plan_id,starts,ends,amount)
    values(g,m,app.plan_id,start_day,start_day+duration-1,app.quoted_amount) returning id into term;
  insert into public.activation_codes(gym_id,role,email,member_id) values(g,'member',app.email,m) returning id into invite;
  update public.club_admissions set status='approved',member_id=m,membership_id=term,invitation_id=invite where id=application;
  insert into public.audit_logs(gym_id,actor,action,subject) values(g,auth.uid(),'admission.approved',application);
  insert into public.notifications(gym_id,member_id,message) values(g,m,'Your membership application was approved.');
  return invite;
end $$;

revoke execute on function public.get_r1_website(),public.save_club_website(uuid,jsonb,boolean),
 public.submit_r1_admission(uuid,text,text,text,date,text,boolean),public.submit_r1_enquiry(text,text,text,text),
 public.review_club_admission(uuid,uuid,boolean) from public,anon,authenticated;
grant execute on function public.get_r1_website(),public.submit_r1_admission(uuid,text,text,text,date,text,boolean),
 public.submit_r1_enquiry(text,text,text,text) to anon,authenticated;
grant execute on function public.save_club_website(uuid,jsonb,boolean),public.review_club_admission(uuid,uuid,boolean) to authenticated;
