import { PGlite } from '@electric-sql/pglite'
const dates = (day, delta) => new Date(Date.parse(day + 'T00:00:00Z') + delta * 86400000).toISOString().slice(0, 10)
const roles = ['owner','manager','reception','trainer','member']

async function insert(tx, table, keys, rows) {
  if (!rows.length) return
  const values = rows.flat()
  const slots = rows.map((_, i) => '(' + keys.map((_, j) => '$' + (i * keys.length + j + 1)).join(',') + ')')
  await tx.query(`insert into ${table}(${keys.join(',')}) values ${slots.join(',')}`, values)
}

export async function makeTemplate(migrations,randomUUID) {
  const engine = await PGlite.create()
  try {
    await engine.exec(`
      create role anon; create role authenticated; create role service_role;
      create schema auth;
      create table auth.users (id uuid primary key,email text,email_confirmed_at timestamptz);
      create function auth.uid() returns uuid language sql stable as
        $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
      grant usage on schema auth to anon,authenticated;
    `)
    for (const migration of migrations) await engine.exec(migration)
    await engine.exec(`
      grant update,delete on public.coaching_plans to authenticated;
      create policy demo_coaching_edit on public.coaching_plans for update to authenticated
       using (public.gym_role(gym_id) in ('owner','trainer') and public.can_see_member(gym_id,member_id))
       with check (public.gym_role(gym_id) in ('owner','trainer') and public.can_see_member(gym_id,member_id));
      create policy demo_coaching_delete on public.coaching_plans for delete to authenticated
       using (public.gym_role(gym_id) in ('owner','trainer') and public.can_see_member(gym_id,member_id));
      grant delete on public.expenses,public.gym_holidays to authenticated;
      create policy demo_expenses_delete on public.expenses for delete to authenticated using (public.gym_role(gym_id)='owner');
      create policy demo_holidays_delete on public.gym_holidays for delete to authenticated using (public.gym_role(gym_id)='owner');
      create policy demo_platform_branches on public.branches for select to authenticated using (public.is_platform_admin());
      create policy demo_member_offers on public.club_campaigns for select to authenticated
        using (public.gym_role(gym_id)='member' and active and
          (select (now() at time zone g.timezone)::date from public.gyms g where g.id=gym_id) between starts and ends);
      create table public.demo_staff_profiles (
        gym_id uuid not null references public.gyms,
        user_id uuid not null references auth.users,
        role text not null,
        name text not null,
        specialty text not null default '',
        primary key (gym_id,user_id)
      );
      alter table public.demo_staff_profiles enable row level security;
      revoke all on public.demo_staff_profiles from public,anon,authenticated;
      grant select on public.demo_staff_profiles to authenticated;
      create policy demo_staff_read on public.demo_staff_profiles for select to authenticated using (public.gym_role(gym_id) is not null);
      create table public.demo_member_feedback (
        id uuid primary key default gen_random_uuid(),
        gym_id uuid not null references public.gyms,
        member_id uuid not null,
        trainer_id uuid,
        rating int not null check (rating between 1 and 5),
        category text not null default 'workout' check (category in ('workout','diet','session','facility')),
        message text not null check (length(trim(message)) between 4 and 1000),
        reply text not null default '' check (length(reply)<=1000),
        created_at timestamptz not null default now(),
        foreign key (gym_id,member_id) references public.members(gym_id,id)
      );
      alter table public.demo_member_feedback enable row level security;
      revoke all on public.demo_member_feedback from public,anon,authenticated;
      grant select,insert,update on public.demo_member_feedback to authenticated;
      create policy demo_feedback_read on public.demo_member_feedback for select to authenticated
       using (public.gym_role(gym_id) in ('owner','trainer','member') and public.can_see_member(gym_id,member_id));
      create policy demo_feedback_insert on public.demo_member_feedback for insert to authenticated
       with check (public.gym_role(gym_id)='member' and exists (select 1 from public.members m where m.gym_id=gym_id and m.id=member_id and m.user_id=auth.uid()));
      create policy demo_feedback_update on public.demo_member_feedback for update to authenticated
       using (public.gym_role(gym_id) in ('owner','trainer') and public.can_see_member(gym_id,member_id))
       with check (public.gym_role(gym_id) in ('owner','trainer') and public.can_see_member(gym_id,member_id));
      create table public.demo_feature_flags (
        name text primary key,
        label text not null,
        description text not null,
        tier text not null,
        enabled boolean not null default true
      );
      alter table public.demo_feature_flags enable row level security;
      revoke all on public.demo_feature_flags from public,anon,authenticated;
      grant select on public.demo_feature_flags to authenticated;
      create policy demo_feature_read on public.demo_feature_flags for select to authenticated using (public.is_platform_admin());
      create function public.toggle_demo_feature(feature text,is_enabled boolean) returns void
      language plpgsql security definer set search_path='' as $$
      begin
        if not public.is_platform_admin() or is_enabled is null then raise exception 'Platform access required.'; end if;
        update public.demo_feature_flags set enabled=is_enabled where name=feature;
        if not found then raise exception 'Feature unavailable.'; end if;
        insert into public.platform_audit_logs(actor,action,details)
          values(auth.uid(),'feature.toggled',jsonb_build_object('feature',feature,'enabled',is_enabled));
      end $$;
      revoke execute on function public.toggle_demo_feature(text,boolean) from public,anon,authenticated;
      grant execute on function public.toggle_demo_feature(text,boolean) to authenticated;
      create function public.upgrade_demo_plan(g uuid,m uuid,p uuid,request uuid) returns uuid
      language plpgsql security definer set search_path='' as $$
      declare business_day date; current_term uuid;
      begin
        if coalesce(public.gym_role(g),'') not in ('owner','reception') then raise exception 'Staff access required.'; end if;
        perform 1 from public.members where gym_id=g and id=m and status='active' for update;
        if not found then raise exception 'Active member required.'; end if;
        if exists(select 1 from public.memberships where gym_id=g and member_id=m and plan_id=p and id=request) then return request; end if;
        select (now() at time zone timezone)::date into business_day from public.gyms where id=g;
        if exists(select 1 from public.memberships where gym_id=g and member_id=m and starts>business_day) then
          raise exception 'A future renewal is already scheduled.';
        end if;
        select id into current_term from public.memberships where gym_id=g and member_id=m and starts<=business_day and ends>=business_day
          order by ends desc limit 1 for update;
        update public.memberships set ends=business_day-1 where gym_id=g and id=current_term and starts<business_day;
        if not found then raise exception 'An active plan started before today is required to upgrade.'; end if;
        return public.renew_membership(g,m,p,request);
      end $$;
      revoke execute on function public.upgrade_demo_plan(uuid,uuid,uuid,uuid) from public,anon,authenticated;
      grant execute on function public.upgrade_demo_plan(uuid,uuid,uuid,uuid) to authenticated;
    `)
    const gyms = []
    const admin = randomUUID()
    await engine.transaction(async tx => {
      const today = (await tx.query("select (now() at time zone 'Asia/Kolkata')::date::text today")).rows[0].today
      await tx.query("insert into auth.users values ($1,'platform@example.test',now())",[admin])
      await tx.query('insert into platform_admins values($1)',[admin])
      await insert(tx,'demo_feature_flags',['name','label','description','tier','enabled'],[
        ['qr_attendance','Dynamic QR Check-In','Rotating reception QR codes & member ID QR validation.','Pro',true],
        ['coaching_builder','Workout & Diet Builder','Structured coaching plans, exercise library & training timetable.','Pro',true],
        ['rewards_leaderboard','Streaks, Rewards & Leaderboard','Milestone achievement badges, prize redemptions & opt-in rankings.','Starter',true],
        ['club_website_cms','Public Club Website & Admissions','Branded storefront editor, campaigns & online admissions.','Business',true],
        ['multi_branch','Multi-Branch Operations','Branch-scoped QR displays, attendance filters & schedules.','Business',true],
      ])
      for (const [key, name, count] of [['demo-iron','Iron District Fitness',150],['demo-pulse','Pulse Strength Club',35]]) {
        const id=randomUUID(), slug=key, timezone='Asia/Kolkata'
        const users=Object.fromEntries(roles.map(role=>[role,randomUUID()]))
        await insert(tx,'auth.users',['id','email','email_confirmed_at'],roles.map(role=>[users[role],role+'.'+key+'@example.test',today]))
        await tx.query("insert into gyms(id,name,slug,timezone,rest_days) values($1,$2,$3,$4,'{}')",[id,name,slug,timezone])
        await tx.query("insert into saas_subscriptions(gym_id,plan,status,member_limit) values($1,$2,$3,300)",[id,key==='demo-iron'?'Business':'Pro',key==='demo-iron'?'active':'trial'])
        await insert(tx,'gym_users',['gym_id','user_id','role'],roles.map(role=>[id,users[role],role]))
        const staffProfiles=key==='demo-iron'
          ? [[id,users.owner,'owner','Rajesh Verma','Gym Owner & Operations'],[id,users.manager,'manager','Neha Desai','Gym Operations'],[id,users.reception,'reception','Priya Nair','Front Desk Coordinator'],[id,users.trainer,'trainer','Coach Vikram Mehta','Strength & Conditioning']]
          : [[id,users.owner,'owner','Karan Malhotra','Club Director'],[id,users.manager,'manager','Dev Shah','Gym Operations'],[id,users.reception,'reception','Sneha Kulkarni','Member Services'],[id,users.trainer,'trainer','Coach Arjun Rao','Functional Training']]
        await insert(tx,'demo_staff_profiles',['gym_id','user_id','role','name','specialty'],staffProfiles)
        const branch=randomUUID(), second=randomUUID()
        await insert(tx,'branches',['id','gym_id','name'],[[branch,id,'Main Branch'],[second,id,'Annex']])
        const primary=randomUUID(), quarterly=randomUUID()
        await insert(tx,'membership_plans',['id','gym_id','name','days','price','public_visible','public_description'],[
          [primary,id,'Monthly Strength',30,100000,true,'Open gym and guided induction.'],
          [quarterly,id,'Quarterly Performance',90,280000,true,'Open gym and monthly goal review.'],
        ])
        const first=key==='demo-iron'?['Aarav Sharma','Meera Patel','Rohan Kapoor','Ishita Rao','Kabir Singh','Ananya Das']:['Vihaan Joshi','Nisha Menon','Arjun Shah','Kavya Nair']
        const given=['Aditya','Ira','Dev','Sana','Rhea','Dhruv','Maya','Neel','Tara','Avni','Ayaan','Reya','Om','Dia','Yash']
        const surnames=['Sen','Banerjee','Shah','Gupta','Nair','Rao','Mitra','Reddy','Sharma','Kapoor']
        const people=Array.from({length:count},(_,i)=>({id:randomUUID(),name:first[i]??given[i%given.length]+' '+surnames[Math.floor(i/given.length)],i}))
        const member=people[0].id
        await insert(tx,'members',['id','gym_id','name','phone','user_id','trainer_id','schedule','leaderboard','created_at'],
          people.map(p=>[p.id,id,p.name,'+1 202-555-'+String(100+(p.i%100)).padStart(4,'0'),p.i===0?users.member:null,p.i<12?users.trainer:null,[0,1,2,3,4,5,6],p.i<15,today+'T02:00:00Z']))
        const paidCount=key==='demo-iron'?125:27
        const activeCount=key==='demo-iron'?128:30
        const terms=people.map(p=>[randomUUID(),id,p.id,primary,dates(today,-50),dates(today,p.i===0?23:p.i===19?0:p.i===20?3:p.i===21?7:p.i<activeCount?13:-2),p.i===12?110000:p.i===130?40000:p.i<paidCount?100000:50000])
        await insert(tx,'memberships',['id','gym_id','member_id','plan_id','starts','ends','amount'],terms)
        await insert(tx,'payments',['gym_id','member_id','membership_id','amount','method','recorded_by','created_at'],terms.slice(0,paidCount)
          .map((term,i)=>[id,term[2],term[0],i===12?100000:term[6],i%2?'upi':'cash',users.reception,today+'T03:00:00Z']))
        await tx.query("insert into renewal_requests(gym_id,member_id,plan_id) values($1,$2,$3)",[id,people[1].id,primary])
        const prior=randomUUID()
        await tx.query('insert into memberships(id,gym_id,member_id,plan_id,starts,ends,amount) values($1,$2,$3,$4,$5,$6,0)',
          [prior,id,people[2].id,primary,dates(today,-80),dates(today,-51)])
        await tx.query("insert into membership_renewal_transactions(id,gym_id,member_id,previous_term,renewed_term,payment_id,discount,paid,outstanding,method,notes,actor) select p.membership_id,p.gym_id,p.member_id,$1,p.membership_id,p.id,0,p.amount,0,p.method,'Sample renewal reference',p.recorded_by from payments p where p.membership_id=$2",[prior,terms[2][0]])
        await insert(tx,'expenses',['gym_id','description','amount','category','created_at'],[
          [id,'Facility rent',2500000,'rent',today+'T03:00:00Z'],[id,'Equipment servicing',1000000,'maintenance',today+'T03:00:00Z'],
        ])
        const memberHistory=[...Array.from({length:7},(_,i)=>i+1),...Array.from({length:15},(_,i)=>i+12),31,33,35]
        const visits=[
          ...memberHistory.map(offset=>[id,member,branch,dates(today,-offset),'qr',users.member]),
          ...people.slice(1,key==='demo-iron'?43:8).map((p,i)=>[id,p.id,i%4?branch:second,today,'manual',users.reception]),
          ...people.slice(1,16).flatMap((p,i)=>Array.from({length:6},(_,j)=>[id,p.id,branch,dates(today,-(j+1+i%4)),'manual',users.reception])),
        ]
        await insert(tx,'attendance',['gym_id','member_id','branch_id','attendance_date','source','recorded_by','recorded_at'],visits.map(row=>[...row,row[3]+'T03:30:00Z']))
        await tx.query('update attendance_streaks set longest_streak=15 where gym_id=$1 and member_id=$2',[id,member])
        await insert(tx,'member_achievements',['gym_id','member_id','milestone'],[...[3,7,15].map(n=>[id,member,n]),[id,people[1].id,3]])
        await insert(tx,'notifications',['gym_id','member_id','message'],[
          [id,member,'Your Consistency Champion badge is unlocked.'],
          [id,member,'Your coach assigned a full-body strength plan.'],
        ])
        await insert(tx,'coaching_plans',['gym_id','member_id','kind','title','content','exercise_items'],[
          [id,member,'workout','Full-body strength','Warm up for five minutes. Rest as needed between sets.',JSON.stringify([
            {name:'Goblet squat',sets:'3',reps:'10',rest:'90 seconds',difficulty:'Beginner',instructions:'Keep chest upright and drive knees out.'},
            {name:'Dumbbell row',sets:'3',reps:'12',rest:'60 seconds',difficulty:'Beginner',instructions:'Pull elbow toward hip without twisting torso.'},
          ])],
          [id,member,'diet','Balanced training days','Build regular meals around protein, grains and vegetables. Keep water handy.','[]'],
          [id,member,'progress','Training check-in','Improved squat technique and controlled tempo over three training sessions.','[]'],
          [id,people[1].id,'workout','Upper body hypertrophy','Focus on controlled eccentric reps across compound pushes and pulls.',JSON.stringify([
            {name:'Barbell Bench Press',sets:'4',reps:'8',rest:'120 seconds',difficulty:'Intermediate',instructions:'Retract shoulder blades and touch mid-chest.'},
            {name:'Seated Cable Row',sets:'3',reps:'12',rest:'75 seconds',difficulty:'Beginner',instructions:'Squeeze shoulder blades together for one second.'},
            {name:'Overhead Dumbbell Press',sets:'3',reps:'10',rest:'90 seconds',difficulty:'Intermediate',instructions:'Brace core and press straight overhead.'},
            {name:'Face Pulls',sets:'3',reps:'15',rest:'60 seconds',difficulty:'Beginner',instructions:'Pull rope toward forehead with high elbows.'},
          ])],
          [id,people[2].id,'workout','Lower body & conditioning','Prioritize hip hinge mechanics followed by steady conditioning.',JSON.stringify([
            {name:'Romanian Deadlift',sets:'4',reps:'8',rest:'120 seconds',difficulty:'Intermediate',instructions:'Hinge at hips with a flat back and soft knees.'},
            {name:'Walking Lunges',sets:'3',reps:'12 each',rest:'75 seconds',difficulty:'Beginner',instructions:'Step long enough to keep front shin vertical.'},
            {name:'Kettlebell Swing',sets:'3',reps:'15',rest:'60 seconds',difficulty:'Intermediate',instructions:'Snap hips explosively; arms stay relaxed.'},
            {name:'Plank Hold',sets:'3',duration:'45 seconds',rest:'45 seconds',difficulty:'Beginner',instructions:'Keep glutes and ribs braced in one line.'},
          ])],
        ])
        await insert(tx,'training_sessions',['gym_id','member_id','trainer_id','starts_at','duration_minutes','status','note'],[
          [id,member,users.trainer,new Date(Date.now()+2*3600000).toISOString(),45,'scheduled','Technique review & squat depth check'],
          [id,people[1].id,users.trainer,new Date(Date.now()-3*3600000).toISOString(),45,'completed','Upper body hypertrophy & mobility warm-up'],
          [id,people[2].id,users.trainer,new Date(Date.now()+4*3600000).toISOString(),60,'scheduled','Posterior chain progression & conditioning'],
          [id,people[3].id,users.trainer,new Date(Date.now()+6*3600000).toISOString(),45,'scheduled','Core stability & beginner form onboarding'],
        ])
        await insert(tx,'demo_member_feedback',['gym_id','member_id','trainer_id','rating','category','message','reply'],[
          [id,member,users.trainer,5,'workout','The tempo cues on goblet squats really helped my knee tracking today.','Great progress! We will add 2.5 kg next week.'],
          [id,people[1].id,users.trainer,5,'session','Morning upper body session felt well-paced and shoulder mobility is improving.',''],
          [id,people[2].id,users.trainer,4,'diet','Meal timings around evening workouts feel sustainable so far.','Keep hydration steady before 6 PM sessions.'],
        ])
        const rewardId=randomUUID()
        await tx.query("insert into rewards(id,gym_id,title,description,milestone) values($1,$2,'Guest training pass','Bring a friend to one sample training session.',3)",[rewardId,id])
        await tx.query("insert into reward_redemptions(gym_id,reward_id,member_id) values($1,$2,$3)",[id,rewardId,people[1].id])
        await insert(tx,'audit_logs',['gym_id','actor','action','subject'],[
          [id,users.owner,'membership.renewed',terms[0][0]],
          [id,users.reception,'payment.collected',terms[0][0]],
        ])
        await tx.query("insert into club_campaigns(gym_id,title,description,starts,ends,active,coupon) values($1,'Training induction','A sample coaching induction for new members.', $2,$3,true,'DEMO-START')",[id,today,dates(today,14)])
        await tx.query("insert into club_website(gym_id,draft,published) values($1,$2,$2)",[id,JSON.stringify({businessName:name,headline:'Build strength today.',about:'Fictional club content for the isolated demo.',trialEnabled:true})])
        await tx.query("insert into club_enquiries(gym_id,name,email,topic,message) values($1,'Riya Bose','riya@example.test','trial','I would like to try an evening strength session.')",[id])
        await tx.query("insert into club_admissions(gym_id,plan_id,name,email,phone,joining_date,method,quoted_amount) values($1,$2,'Nikhil Sen','nikhil@example.test','+1 202-555-0140',$3,'cash',100000)",[id,primary,dates(today,2)])
        await tx.query("insert into support_tickets(gym_id,subject,message) values($1,'Sample QR printer setup','Please share the reception display setup instructions.')",[id])
        gyms.push({id,slug,name,timezone,key,users,member,branch})
      }
      await tx.exec('select public.enqueue_renewal_reminders()')
    })
    const tables={}
    const {rows}=await engine.query("select table_name,column_name from information_schema.columns where table_schema='public'")
    for(const row of rows) (tables[row.table_name]??=new Set()).add(row.column_name)
    return { image:await engine.dumpDataDir('gzip'),gyms,admin,tables }
  } finally {
    await engine.close()
  }
}
