create table public.transformation_site_provisioners (user_id uuid primary key references auth.users);
alter table public.transformation_site_provisioners enable row level security;
revoke all on public.transformation_site_provisioners from public,anon,authenticated;

create function public.protect_transformation_slug() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.slug='transformation-fitness-gym' and auth.uid() is not null
    and not exists(select 1 from public.transformation_site_provisioners where user_id=auth.uid()) then
    raise exception 'An authorized club provisioner must activate the Transformation Gym website.';
  end if;
  return new;
end $$;
revoke execute on function public.protect_transformation_slug() from public,anon,authenticated;
create trigger protect_transformation_slug before insert or update of slug on public.gyms
  for each row execute function public.protect_transformation_slug();

alter table public.membership_plans
  add column admission_fee int not null default 0 check (admission_fee>=0),
  add column promotional_price int check (promotional_price>=0 and promotional_price<=price),
  add column offer_starts date, add column offer_ends date,
  add column participants int not null default 1 check (participants between 1 and 2),
  add constraint plan_offer_period check (
    (promotional_price is null and offer_starts is null and offer_ends is null)
    or (promotional_price is not null and offer_starts is not null and offer_ends is not null and offer_ends>=offer_starts)
  ),
  add constraint plan_total_paise check (price::bigint+admission_fee<=2147483647);

alter table public.club_admissions
  add column companion_name text check (length(trim(companion_name)) between 2 and 100),
  add column companion_email text check (length(companion_email) between 5 and 254 and companion_email like '%_@_%._%' and companion_email<>email),
  add column companion_phone text check (length(companion_phone) between 7 and 30),
  add column companion_invitation_id uuid,
  add constraint companion_details check (num_nonnulls(companion_name,companion_email,companion_phone) in (0,3));

create table public.club_campaigns (
  id uuid primary key default gen_random_uuid(), gym_id uuid not null references public.gyms,
  title text not null check (length(trim(title)) between 2 and 120),
  description text not null check (length(trim(description)) between 4 and 1200),
  image text check (image is null or image ~ '^https://'),
  regular_price int check (regular_price>=0), offer_price int check (offer_price>=0),
  starts date not null, ends date not null check (ends>=starts),
  plan_id uuid, terms text not null default '' check (length(terms)<=1200),
  coupon text not null default '' check (length(coupon)<=40),
  active boolean not null default false, homepage boolean not null default false,
  foreign key (gym_id,plan_id) references public.membership_plans(gym_id,id),
  check (num_nonnulls(regular_price,offer_price)=0 or
    (regular_price is not null and offer_price is not null and offer_price<=regular_price))
);
alter table public.club_campaigns enable row level security;
revoke all on public.club_campaigns from public,anon,authenticated;
grant select,insert,update on public.club_campaigns to authenticated;
create policy owner_campaigns on public.club_campaigns for all to authenticated
  using (public.gym_role(gym_id)='owner') with check (public.gym_role(gym_id)='owner');

create table public.club_pricing_references (
  gym_id uuid not null references public.gyms, source text not null, starts date, ended date not null,
  details jsonb not null, primary key (gym_id,source)
);
alter table public.club_pricing_references enable row level security;
revoke all on public.club_pricing_references from public,anon,authenticated;
grant select on public.club_pricing_references to authenticated;
create policy owner_pricing_references on public.club_pricing_references for select to authenticated
  using (public.gym_role(gym_id)='owner');
create function public.seed_transformation_references() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.slug='transformation-fitness-gym' then
    insert into public.club_pricing_references values
      (new.id,'2025 promotional poster',null,'2025-10-31',
        '{"monthly_paise":120000,"quarterly_paise":289900,"half_yearly_paise":399900,"yearly_paise":599900,"couple_yearly_paise":1000000,"admission_fee_paise":0,"yearly_bag":true}'),
      (new.id,'2026 promotional poster','2026-07-17','2026-08-15',
        '{"annual_reference_paise":799900,"annual_promotional_paise":649900,"annual_couple_promotional_paise":1199900}')
    on conflict do nothing;
  end if;
  return new;
end $$;
revoke execute on function public.seed_transformation_references() from public,anon,authenticated;
create trigger seed_transformation_references after insert or update of slug on public.gyms
  for each row execute function public.seed_transformation_references();

create function public.get_transformation_website() returns jsonb
language sql stable security definer set search_path='' as $$
  select jsonb_build_object(
    'content',coalesce(w.published,'{}'::jsonb)-'offers',
    'plans',coalesce((select jsonb_agg(jsonb_build_object(
      'id',p.id,'name',p.name,'days',p.days,'regular',p.price,'admission',p.admission_fee,'participants',p.participants,
      'price',case when local_date.today between p.offer_starts and p.offer_ends then p.promotional_price else p.price end + p.admission_fee,
      'description',p.public_description) order by p.days,p.name)
      from public.membership_plans p where p.gym_id=g.id and p.active and p.public_visible),'[]'::jsonb),
    'campaigns',coalesce((select jsonb_agg(jsonb_build_object(
      'id',c.id,'title',c.title,'description',c.description,'image',c.image,'regular',c.regular_price,
      'discount',c.offer_price,'endsAt',((c.ends+1)::timestamp at time zone g.timezone),
      'homepage',c.homepage,'plan',case when c.offer_price is null or c.offer_price =
        (case when local_date.today between p.offer_starts and p.offer_ends then p.promotional_price else p.price end)+p.admission_fee
        then p.id end,'terms',c.terms,'coupon',c.coupon) order by c.ends,c.id)
      from public.club_campaigns c left join public.membership_plans p on p.gym_id=c.gym_id and p.id=c.plan_id and p.active and p.public_visible
      where c.gym_id=g.id and c.active and local_date.today between c.starts and c.ends
        and (c.plan_id is null or p.id is not null)),'[]'::jsonb),
    'today',local_date.today)
  from public.gyms g cross join lateral (select (now() at time zone g.timezone)::date as today) local_date
  left join public.club_website w on w.gym_id=g.id where g.slug='transformation-fitness-gym'
$$;

create function public.save_transformation_website(g uuid,content jsonb,publish boolean) returns void
language plpgsql security definer set search_path='' as $$
declare extras jsonb; key text; value jsonb; original jsonb; clean_training jsonb; entry jsonb; attribute text;
begin
  extras:=coalesce((select jsonb_object_agg(k,v) from jsonb_each(content) j(k,v)
    where k in ('businessName','personalTraining','beginnerGuide','mapEmbed')),'{}'::jsonb);
  for key,value in select * from jsonb_each(extras) loop
    if jsonb_typeof(value)<>'string' or length(extras->>key)>3000 then raise exception 'Invalid website text.'; end if;
    if key='mapEmbed' and extras->>key<>'' and extras->>key !~ '^https://(www\.)?google\.com/maps/embed([/?]|$)' then
      raise exception 'Use a verified Google Maps embed URL.';
    end if;
  end loop;
  original:=content-array['businessName','personalTraining','beginnerGuide','mapEmbed'];
  if jsonb_typeof(original->'training')='array' then
    for entry in select * from jsonb_array_elements(original->'training') loop
      if jsonb_typeof(entry)<>'object' then raise exception 'Invalid training entry.'; end if;
      foreach attribute in array array['approach','experience','commitment','trainer'] loop
        if entry ? attribute and (jsonb_typeof(entry->attribute)<>'string' or length(entry->>attribute)>1200) then
          raise exception 'Invalid training details.';
        end if;
      end loop;
    end loop;
    select coalesce(jsonb_agg(j.value-array['approach','experience','commitment','trainer'] order by j.position),'[]')
      into clean_training from jsonb_array_elements(original->'training') with ordinality j(value,position);
    extras:=extras||jsonb_build_object('training',original->'training');
    original:=jsonb_set(original,'{training}',clean_training);
  end if;
  perform public.save_club_website(g,original,publish);
  update public.club_website set draft=draft||extras,published=case when publish then published||extras else published end where gym_id=g;
end $$;

create function public.submit_transformation_admission(p uuid,n text,e text,ph text,j date,method text,terms boolean,
  second_name text default null,second_email text default null,second_phone text default null) returns uuid
language plpgsql security definer set search_path='' as $$
declare g uuid; today date; plan public.membership_plans; amount int; reference uuid;
begin
  select id,(now() at time zone timezone)::date into g,today from public.gyms where slug='transformation-fitness-gym';
  if g is null or terms is distinct from true or j is null or j not between today and today+90 then
    raise exception 'Review the membership terms and select an available joining date.';
  end if;
  select * into plan from public.membership_plans where gym_id=g and id=p and active and public_visible;
  if not found then raise exception 'Select a published membership plan.'; end if;
  if plan.participants=2 and num_nonnulls(second_name,second_email,second_phone)<>3
    or plan.participants=1 and num_nonnulls(second_name,second_email,second_phone)<>0 then
    raise exception 'The applicant details must match the number of plan participants.';
  end if;
  amount:=case when today between plan.offer_starts and plan.offer_ends then plan.promotional_price else plan.price end+plan.admission_fee;
  insert into public.club_admissions(gym_id,plan_id,name,email,phone,joining_date,method,quoted_amount,companion_name,companion_email,companion_phone)
    values(g,p,trim(n),lower(trim(e)),trim(ph),j,method,amount,trim(second_name),lower(trim(second_email)),trim(second_phone))
    returning id into reference;
  return reference;
exception when unique_violation then raise exception 'An application for this email is already awaiting review.';
end $$;

create function public.create_companion_membership() returns trigger
language plpgsql security definer set search_path='' as $$
declare second_member uuid; invite uuid; dates public.memberships;
begin
  if old.status='pending' and new.status='approved' and new.companion_name is not null then
    select * into strict dates from public.memberships where gym_id=new.gym_id and id=new.membership_id;
    second_member:=public.save_member(new.gym_id,null,new.companion_name,new.companion_phone,'active',array[1,2,3,4,5,6]);
    insert into public.memberships(gym_id,member_id,plan_id,starts,ends,amount)
      values(new.gym_id,second_member,new.plan_id,dates.starts,dates.ends,0);
    insert into public.activation_codes(gym_id,role,email,member_id)
      values(new.gym_id,'member',new.companion_email,second_member) returning id into invite;
    new.companion_invitation_id:=invite;
    insert into public.notifications(gym_id,member_id,message) values(new.gym_id,second_member,'Your couple membership application was approved.');
  end if;
  return new;
end $$;
revoke execute on function public.create_companion_membership() from public,anon,authenticated;
create trigger create_companion_membership before update of status on public.club_admissions
  for each row execute function public.create_companion_membership();

alter table public.club_enquiries add column phone text check (length(phone) between 7 and 30);
alter table public.club_enquiries alter column email drop not null;
alter table public.club_enquiries add constraint enquiry_contact_method check (email is not null or phone is not null);
create function public.submit_transformation_enquiry(n text,e text,ph text,topic text,msg text) returns void
language plpgsql security definer set search_path='' as $$
declare g uuid; identity text; email_address text; phone_number text;
begin
  select id into g from public.gyms where slug='transformation-fitness-gym';
  if g is null then raise exception 'Online enquiries are temporarily unavailable.'; end if;
  email_address:=nullif(lower(trim(e)),'');
  phone_number:=nullif(regexp_replace(trim(ph),'[^0-9+]','','g'),'');
  identity:=coalesce(email_address,phone_number);
  if identity is null then raise exception 'Provide a contact email or phone number.'; end if;
  perform pg_advisory_xact_lock(hashtextextended(identity,0));
  if (select count(*) from public.club_enquiries where gym_id=g and coalesce(email,phone)=identity and created_at>now()-interval '1 hour')>=3 then
    raise exception 'Please wait before sending another enquiry.';
  end if;
  insert into public.club_enquiries(gym_id,name,email,phone,topic,message) values(g,trim(n),email_address,phone_number,topic,trim(msg));
end $$;

revoke execute on function public.get_transformation_website(),public.save_transformation_website(uuid,jsonb,boolean),
 public.submit_transformation_admission(uuid,text,text,text,date,text,boolean,text,text,text),
 public.submit_transformation_enquiry(text,text,text,text,text) from public,anon,authenticated;
grant execute on function public.get_transformation_website(),
 public.submit_transformation_admission(uuid,text,text,text,date,text,boolean,text,text,text),
 public.submit_transformation_enquiry(text,text,text,text,text) to anon,authenticated;
grant execute on function public.save_transformation_website(uuid,jsonb,boolean) to authenticated;
