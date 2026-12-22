(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/demo/actions.mjs [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "demoError",
    ()=>demoError,
    "publicIdentity",
    ()=>publicIdentity,
    "reject",
    ()=>reject,
    "runAction",
    ()=>runAction,
    "selectRole",
    ()=>selectRole
]);
const demoRoles = new Set([
    'owner',
    'manager',
    'reception',
    'trainer',
    'member',
    'super-admin'
]);
const readTables = new Set([
    'gyms',
    'members',
    'plans',
    'membership_plans',
    'memberships',
    'payments',
    'attendance',
    'branches',
    'expenses',
    'gym_holidays',
    'coaching_plans',
    'notifications',
    'member_achievements',
    'gym_users',
    'rewards',
    'reward_redemptions',
    'training_sessions',
    'workout_completions',
    'audit_logs',
    'payment_refunds',
    'renewal_requests',
    'notification_reads',
    'membership_renewal_transactions',
    'club_website',
    'club_admissions',
    'club_enquiries',
    'club_campaigns',
    'club_pricing_references',
    'saas_subscriptions',
    'saas_plans',
    'support_tickets',
    'platform_audit_logs',
    'demo_staff_profiles',
    'demo_member_feedback',
    'demo_feature_flags'
]);
const writeTables = new Set([
    'membership_plans',
    'expenses',
    'coaching_plans',
    'gym_holidays',
    'membership_freezes',
    'rewards',
    'club_enquiries',
    'club_campaigns',
    'support_tickets',
    'demo_member_feedback'
]);
const deleteTables = new Set([
    'coaching_plans',
    'expenses',
    'gym_holidays'
]);
const tenantRpcs = new Set([
    'save_member',
    'assign_trainer',
    'renew_membership',
    'collect_payment',
    'record_payment_refund',
    'request_membership_renewal',
    'review_membership_renewal',
    'check_in',
    'correct_attendance',
    'issue_qr',
    'issue_member_card',
    'check_in_member_card',
    'member_streak',
    'leaderboard',
    'set_leaderboard',
    'set_renewal_reminders',
    'redeem_reward',
    'fulfill_reward',
    'add_branch',
    'update_branch',
    'configure_reminders',
    'set_staff_suspension',
    'save_smart_club_website',
    'review_club_admission',
    'complete_workout',
    'schedule_training_local',
    'set_training_status',
    'upgrade_demo_plan',
    'process_membership_renewal',
    'configure_renewal_policy',
    'mark_notification_read',
    'override_membership_attendance'
]);
const platformRpcs = new Set([
    'manage_subscription',
    'manage_plan',
    'resolve_ticket',
    'toggle_demo_feature'
]);
const tableRpcs = new Set([
    'member_streak',
    'leaderboard'
]);
const identifier = /^[a-z][a-z_0-9]*$/;
class RequestError extends Error {
    constructor(status, message){
        super(message);
        this.status = status;
    }
}
const reject = (status, message)=>{
    throw new RequestError(status, message);
};
function asUser(group, user, fn) {
    return group.engine.transaction(async (tx)=>{
        await tx.exec('set local role authenticated');
        await tx.query("select set_config('request.jwt.claim.sub',$1,true)", [
            user
        ]);
        return fn(tx);
    });
}
function publicIdentity(session, expiresAt) {
    const { users, member, branch, ...gym } = session.gym;
    return {
        role: session.role,
        gym,
        memberId: session.role === 'member' ? member : undefined,
        gyms: session.group.template.gyms.map(({ users, member, branch, ...g })=>g),
        expiresAt
    };
}
function selectRole(group, input) {
    if (!demoRoles.has(input.role)) reject(400, 'Choose a demo role.');
    const source = group.template;
    const requested = input.gym || 'demo-iron';
    const gym = source.gyms.find((item)=>item.key === requested || item.id === requested);
    if (!gym) reject(400, 'Choose a demo gym.');
    return {
        group,
        gym,
        role: input.role,
        user: input.role === 'super-admin' ? source.admin : gym.users[input.role]
    };
}
function runRpc(tx, session, name, args) {
    const platform = session.role === 'super-admin';
    if (platform ? !platformRpcs.has(name) : !tenantRpcs.has(name)) reject(403, 'This action is unavailable in this demo role.');
    if (!platform && args.g !== session.gym.id) reject(403, 'This session belongs to another demo gym.');
    const keys = Object.keys(args);
    if (keys.some((key)=>!identifier.test(key))) reject(400, 'Invalid action arguments.');
    const params = keys.map((key, i)=>key + ' => $' + (i + 1)).join(',');
    return tx.query(tableRpcs.has(name) ? `select * from public.${name}(${params})` : `select public.${name}(${params}) as value`, keys.map((key)=>args[key])).then((result)=>tableRpcs.has(name) ? result.rows : result.rows[0]?.value ?? null);
}
function filterQuery(url, req, columns, session, table, args) {
    const where = [];
    const scope = (key, value)=>{
        args.push(value);
        where.push(`${key} = $${args.length}`);
    };
    if (session.role !== 'super-admin') {
        if (columns.has('gym_id')) scope('gym_id', session.gym.id);
        else if (table === 'gyms') scope('id', session.gym.id);
    }
    for (const [key, value] of url.searchParams){
        if ([
            'select',
            'order',
            'limit',
            'offset'
        ].includes(key)) continue;
        if (!columns.has(key)) reject(400, 'Unknown filter column.');
        if (value.startsWith('eq.')) scope(key, value.slice(3));
        else if (value === 'is.null') where.push(key + ' is null');
        else reject(400, 'Unsupported demo filter.');
    }
    const fields = url.searchParams.get('select') || '*';
    const projection = fields === '*' ? '*' : fields.split(',').map((column)=>{
        if (!columns.has(column)) reject(400, 'Unknown output column.');
        return column;
    }).join(',');
    const order = url.searchParams.get('order')?.split('.') || [];
    if (order.length && (!columns.has(order[0]) || ![
        'asc',
        'desc'
    ].includes(order[1]))) reject(400, 'Unsupported demo sort.');
    const ordering = order.length ? ` order by ${order[0]} ${order[1]}` : '';
    const limit = Math.min(500, Math.max(1, Number(url.searchParams.get('limit') || 500)));
    const offset = Math.max(0, Number(url.searchParams.get('offset') || 0));
    if (!Number.isSafeInteger(limit) || !Number.isSafeInteger(offset)) reject(400, 'Invalid page.');
    return {
        where: where.length ? ' where ' + where.join(' and ') : '',
        projection,
        ordering,
        limit,
        offset,
        object: req.headers.accept?.includes('vnd.pgrst.object')
    };
}
async function runTable(tx, session, table, url, req, values) {
    const columns = session.group.template.tables[table];
    if (!columns) reject(404, 'Demo records are unavailable.');
    const method = req.method;
    if (method === 'GET' && !readTables.has(table) || method === 'DELETE' && !deleteTables.has(table) || (method === 'POST' || method === 'PATCH') && !writeTables.has(table)) reject(403, 'This demo operation is unavailable.');
    if (session.role === 'super-admin' && ![
        'gyms',
        'branches',
        'saas_subscriptions',
        'saas_plans',
        'support_tickets',
        'platform_audit_logs',
        'demo_feature_flags'
    ].includes(table)) {
        reject(403, 'Demo platform administrators cannot read member records.');
    }
    const args = [];
    if (method === 'GET') {
        const q = filterQuery(url, req, columns, session, table, args);
        const result = await tx.query(`select to_jsonb(demo_row) as row from (select ${q.projection} from public.${table}${q.where}${q.ordering} limit ${q.limit} offset ${q.offset}) demo_row`, args);
        const rows = result.rows.map((item)=>item.row);
        return q.object ? rows[0] ?? null : rows;
    }
    if (method === 'DELETE') {
        const q = filterQuery(url, req, columns, session, table, args);
        if (!q.where) reject(400, 'Filter required to delete demo record.');
        const result = await tx.query(`with affected as (delete from public.${table}${q.where} returning ${q.projection}) select to_jsonb(affected) as row from affected`, args);
        const rows = result.rows.map((item)=>item.row);
        return q.object ? rows[0] ?? null : rows;
    }
    if (![
        'POST',
        'PATCH'
    ].includes(method)) reject(405, 'Unsupported demo operation.');
    const keys = Object.keys(values);
    if (!keys.length || keys.some((key)=>!columns.has(key))) reject(400, 'Invalid record fields.');
    if (values.gym_id !== undefined && values.gym_id !== session.gym.id) reject(403, 'This session belongs to another demo gym.');
    args.push(...keys.map((key)=>values[key]));
    const q = filterQuery(url, req, columns, session, table, args);
    const result = method === 'POST' ? await tx.query(`with affected as (insert into public.${table}(${keys.join(',')}) values(${keys.map((_, i)=>'$' + (i + 1)).join(',')}) returning ${q.projection}) select to_jsonb(affected) as row from affected`, args.slice(0, keys.length)) : await tx.query(`with affected as (update public.${table} set ${keys.map((key, i)=>key + '=$' + (i + 1)).join(',')}${q.where} returning ${q.projection}) select to_jsonb(affected) as row from affected`, args);
    const rows = result.rows.map((item)=>item.row);
    return q.object ? rows[0] ?? null : rows;
}
async function runAction(session, url, method, headers, input) {
    const route = url.pathname.slice('/api/demo/'.length);
    if (route === 'simulate-qr' && method === 'POST') {
        if (session.role !== 'member') reject(403, 'Member access required.');
        const qr = await asUser(session.group, session.gym.users.owner, (tx)=>tx.query('select public.issue_qr($1,$2) as token', [
                session.gym.id,
                session.gym.branch
            ]));
        const result = await asUser(session.group, session.user, (tx)=>runRpc(tx, session, 'check_in', {
                g: session.gym.id,
                m: null,
                b: null,
                token: qr.rows[0].token
            }));
        return [
            200,
            result
        ];
    } else if (route === 'visitor' && method === 'POST') {
        if (![
            'owner',
            'manager',
            'reception'
        ].includes(session.role)) reject(403, 'Reception access required.');
        if (![
            'visit',
            'trial'
        ].includes(input.topic)) reject(400, 'Select a visitor type.');
        const result = await session.group.engine.query('insert into club_enquiries(gym_id,name,email,topic,message) values($1,$2,$3,$4,$5) returning id', [
            session.gym.id,
            input.name,
            input.email,
            input.topic,
            input.notes
        ]);
        return [
            201,
            result.rows[0]
        ];
    } else if (route === 'simulate-reminder' && method === 'POST') {
        if (![
            'owner',
            'manager',
            'reception'
        ].includes(session.role)) reject(403, 'Staff access required.');
        const result = await asUser(session.group, session.user, (tx)=>tx.query("select public.gym_role($1) in ('owner','reception') as allowed", [
                session.gym.id
            ]));
        if (!result.rows[0].allowed) reject(403, 'Staff access required.');
        const notice = await session.group.engine.query(`
      insert into notifications(gym_id,member_id,message,delivery_key,reminder_term_id)
      select t.gym_id,t.member_id,
        format('Demo WhatsApp renewal reminder: your membership ends on %s.',t.ends),
        'demo-whatsapp:'||t.id::text||':'||(now() at time zone g.timezone)::date::text,t.id
      from memberships t join gyms g on g.id=t.gym_id
      where t.gym_id=$1 and t.id=$2
      on conflict do nothing returning id`, [
            session.gym.id,
            input.term
        ]);
        return [
            200,
            {
                recorded: notice.rows.length > 0
            }
        ];
    } else if (route.startsWith('rest/v1/rpc/') && method === 'POST') {
        const args = input;
        const action = route.slice('rest/v1/rpc/'.length);
        const result = action === 'delete_demo_member' ? await removeDemoMember(session, args) : await asUser(session.group, session.user, (tx)=>runRpc(tx, session, action, args));
        return [
            200,
            result
        ];
    } else if (route.startsWith('rest/v1/')) {
        const table = route.slice('rest/v1/'.length);
        if (!identifier.test(table)) reject(404, 'Unknown demo resource.');
        const values = method === 'GET' ? {} : input;
        const result = await asUser(session.group, session.user, (tx)=>runTable(tx, session, table, url, {
                method,
                headers
            }, values));
        return [
            method === 'POST' ? 201 : 200,
            result
        ];
    } else reject(404, 'Unknown demo action.');
}
function demoError(error) {
    const denied = error.code === '42501' || error.code === 'P0001' && /access required|access denied/i.test(error.message);
    const status = error instanceof RequestError ? error.status : denied ? 403 : error.code ? 400 : 500;
    if (status === 500) console.error('Demo server error:', error);
    return [
        status,
        {
            code: error.code ?? String(status),
            message: status === 500 ? 'The demo workspace could not be loaded.' : error.message,
            details: null,
            hint: null
        }
    ];
}
async function removeDemoMember(session, { g, m }) {
    if (session.role !== 'owner' || g !== session.gym.id) reject(403, 'Demo owner access required.');
    return session.group.engine.transaction(async (tx)=>{
        const member = await tx.query('select user_id from members where gym_id=$1 and id=$2 for update', [
            g,
            m
        ]);
        if (!member.rows.length || member.rows[0].user_id) reject(400, 'The demo login profile must stay available.');
        await tx.query('delete from notification_reads where gym_id=$1 and notification_id in (select id from notifications where gym_id=$1 and member_id=$2)', [
            g,
            m
        ]);
        for (const table of [
            'membership_renewal_transactions',
            'payment_refunds',
            'payments',
            'workout_completions',
            'coaching_plans',
            'training_sessions',
            'member_card_tokens',
            'demo_member_feedback',
            'reward_redemptions',
            'renewal_requests',
            'club_admissions',
            'activation_codes',
            'membership_freezes',
            'attendance',
            'attendance_streaks',
            'member_achievements',
            'notifications',
            'memberships'
        ]){
            await tx.query(`delete from public.${table} where gym_id=$1 and member_id=$2`, [
                g,
                m
            ]);
        }
        await tx.query('delete from members where gym_id=$1 and id=$2', [
            g,
            m
        ]);
        return null;
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/demo/seed.mjs [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "makeTemplate",
    ()=>makeTemplate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$electric$2d$sql$2f$pglite$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@electric-sql/pglite/dist/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$electric$2d$sql$2f$pglite$2f$dist$2f$chunk$2d$GE4YWJAD$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__d__as__PGlite$3e$__ = __turbopack_context__.i("[project]/node_modules/@electric-sql/pglite/dist/chunk-GE4YWJAD.js [app-client] (ecmascript) <export d as PGlite>");
;
const dates = (day, delta)=>new Date(Date.parse(day + 'T00:00:00Z') + delta * 86400000).toISOString().slice(0, 10);
const roles = [
    'owner',
    'manager',
    'reception',
    'trainer',
    'member'
];
async function insert(tx, table, keys, rows) {
    if (!rows.length) return;
    const values = rows.flat();
    const slots = rows.map((_, i)=>'(' + keys.map((_, j)=>'$' + (i * keys.length + j + 1)).join(',') + ')');
    await tx.query(`insert into ${table}(${keys.join(',')}) values ${slots.join(',')}`, values);
}
async function makeTemplate(migrations, randomUUID) {
    const engine = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$electric$2d$sql$2f$pglite$2f$dist$2f$chunk$2d$GE4YWJAD$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__d__as__PGlite$3e$__["PGlite"].create();
    try {
        await engine.exec(`
      create role anon; create role authenticated; create role service_role;
      create schema auth;
      create table auth.users (id uuid primary key,email text,email_confirmed_at timestamptz);
      create function auth.uid() returns uuid language sql stable as
        $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
      grant usage on schema auth to anon,authenticated;
    `);
        for (const migration of migrations)await engine.exec(migration);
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
    `);
        const gyms = [];
        const admin = randomUUID();
        await engine.transaction(async (tx)=>{
            const today = (await tx.query("select (now() at time zone 'Asia/Kolkata')::date::text today")).rows[0].today;
            await tx.query("insert into auth.users values ($1,'platform@example.test',now())", [
                admin
            ]);
            await tx.query('insert into platform_admins values($1)', [
                admin
            ]);
            await insert(tx, 'demo_feature_flags', [
                'name',
                'label',
                'description',
                'tier',
                'enabled'
            ], [
                [
                    'qr_attendance',
                    'Dynamic QR Check-In',
                    'Rotating reception QR codes & member ID QR validation.',
                    'Pro',
                    true
                ],
                [
                    'coaching_builder',
                    'Workout & Diet Builder',
                    'Structured coaching plans, exercise library & training timetable.',
                    'Pro',
                    true
                ],
                [
                    'rewards_leaderboard',
                    'Streaks, Rewards & Leaderboard',
                    'Milestone achievement badges, prize redemptions & opt-in rankings.',
                    'Starter',
                    true
                ],
                [
                    'club_website_cms',
                    'Public Club Website & Admissions',
                    'Branded storefront editor, campaigns & online admissions.',
                    'Business',
                    true
                ],
                [
                    'multi_branch',
                    'Multi-Branch Operations',
                    'Branch-scoped QR displays, attendance filters & schedules.',
                    'Business',
                    true
                ]
            ]);
            for (const [key, name, count] of [
                [
                    'demo-iron',
                    'Iron District Fitness',
                    150
                ],
                [
                    'demo-pulse',
                    'Pulse Strength Club',
                    35
                ]
            ]){
                const id = randomUUID(), slug = key, timezone = 'Asia/Kolkata';
                const users = Object.fromEntries(roles.map((role)=>[
                        role,
                        randomUUID()
                    ]));
                await insert(tx, 'auth.users', [
                    'id',
                    'email',
                    'email_confirmed_at'
                ], roles.map((role)=>[
                        users[role],
                        role + '.' + key + '@example.test',
                        today
                    ]));
                await tx.query("insert into gyms(id,name,slug,timezone,rest_days) values($1,$2,$3,$4,'{}')", [
                    id,
                    name,
                    slug,
                    timezone
                ]);
                await tx.query("insert into saas_subscriptions(gym_id,plan,status,member_limit) values($1,$2,$3,300)", [
                    id,
                    key === 'demo-iron' ? 'Business' : 'Pro',
                    key === 'demo-iron' ? 'active' : 'trial'
                ]);
                await insert(tx, 'gym_users', [
                    'gym_id',
                    'user_id',
                    'role'
                ], roles.map((role)=>[
                        id,
                        users[role],
                        role
                    ]));
                const staffProfiles = key === 'demo-iron' ? [
                    [
                        id,
                        users.owner,
                        'owner',
                        'Rajesh Verma',
                        'Gym Owner & Operations'
                    ],
                    [
                        id,
                        users.manager,
                        'manager',
                        'Neha Desai',
                        'Gym Operations'
                    ],
                    [
                        id,
                        users.reception,
                        'reception',
                        'Priya Nair',
                        'Front Desk Coordinator'
                    ],
                    [
                        id,
                        users.trainer,
                        'trainer',
                        'Coach Vikram Mehta',
                        'Strength & Conditioning'
                    ]
                ] : [
                    [
                        id,
                        users.owner,
                        'owner',
                        'Karan Malhotra',
                        'Club Director'
                    ],
                    [
                        id,
                        users.manager,
                        'manager',
                        'Dev Shah',
                        'Gym Operations'
                    ],
                    [
                        id,
                        users.reception,
                        'reception',
                        'Sneha Kulkarni',
                        'Member Services'
                    ],
                    [
                        id,
                        users.trainer,
                        'trainer',
                        'Coach Arjun Rao',
                        'Functional Training'
                    ]
                ];
                await insert(tx, 'demo_staff_profiles', [
                    'gym_id',
                    'user_id',
                    'role',
                    'name',
                    'specialty'
                ], staffProfiles);
                const branch = randomUUID(), second = randomUUID();
                await insert(tx, 'branches', [
                    'id',
                    'gym_id',
                    'name'
                ], [
                    [
                        branch,
                        id,
                        'Main Branch'
                    ],
                    [
                        second,
                        id,
                        'Annex'
                    ]
                ]);
                const primary = randomUUID(), quarterly = randomUUID();
                await insert(tx, 'membership_plans', [
                    'id',
                    'gym_id',
                    'name',
                    'days',
                    'price',
                    'public_visible',
                    'public_description'
                ], [
                    [
                        primary,
                        id,
                        'Monthly Strength',
                        30,
                        100000,
                        true,
                        'Open gym and guided induction.'
                    ],
                    [
                        quarterly,
                        id,
                        'Quarterly Performance',
                        90,
                        280000,
                        true,
                        'Open gym and monthly goal review.'
                    ]
                ]);
                const first = key === 'demo-iron' ? [
                    'Aarav Sharma',
                    'Meera Patel',
                    'Rohan Kapoor',
                    'Ishita Rao',
                    'Kabir Singh',
                    'Ananya Das'
                ] : [
                    'Vihaan Joshi',
                    'Nisha Menon',
                    'Arjun Shah',
                    'Kavya Nair'
                ];
                const given = [
                    'Aditya',
                    'Ira',
                    'Dev',
                    'Sana',
                    'Rhea',
                    'Dhruv',
                    'Maya',
                    'Neel',
                    'Tara',
                    'Avni',
                    'Ayaan',
                    'Reya',
                    'Om',
                    'Dia',
                    'Yash'
                ];
                const surnames = [
                    'Sen',
                    'Banerjee',
                    'Shah',
                    'Gupta',
                    'Nair',
                    'Rao',
                    'Mitra',
                    'Reddy',
                    'Sharma',
                    'Kapoor'
                ];
                const people = Array.from({
                    length: count
                }, (_, i)=>({
                        id: randomUUID(),
                        name: first[i] ?? given[i % given.length] + ' ' + surnames[Math.floor(i / given.length)],
                        i
                    }));
                const member = people[0].id;
                await insert(tx, 'members', [
                    'id',
                    'gym_id',
                    'name',
                    'phone',
                    'user_id',
                    'trainer_id',
                    'schedule',
                    'leaderboard',
                    'created_at'
                ], people.map((p)=>[
                        p.id,
                        id,
                        p.name,
                        '+1 202-555-' + String(100 + p.i % 100).padStart(4, '0'),
                        p.i === 0 ? users.member : null,
                        p.i < 12 ? users.trainer : null,
                        [
                            0,
                            1,
                            2,
                            3,
                            4,
                            5,
                            6
                        ],
                        p.i < 15,
                        today + 'T02:00:00Z'
                    ]));
                const paidCount = key === 'demo-iron' ? 125 : 27;
                const activeCount = key === 'demo-iron' ? 128 : 30;
                const terms = people.map((p)=>[
                        randomUUID(),
                        id,
                        p.id,
                        primary,
                        dates(today, -50),
                        dates(today, p.i === 0 ? 23 : p.i === 19 ? 0 : p.i === 20 ? 3 : p.i === 21 ? 7 : p.i < activeCount ? 13 : -2),
                        p.i === 12 ? 110000 : p.i === 130 ? 40000 : p.i < paidCount ? 100000 : 50000
                    ]);
                await insert(tx, 'memberships', [
                    'id',
                    'gym_id',
                    'member_id',
                    'plan_id',
                    'starts',
                    'ends',
                    'amount'
                ], terms);
                await insert(tx, 'payments', [
                    'gym_id',
                    'member_id',
                    'membership_id',
                    'amount',
                    'method',
                    'recorded_by',
                    'created_at'
                ], terms.slice(0, paidCount).map((term, i)=>[
                        id,
                        term[2],
                        term[0],
                        i === 12 ? 100000 : term[6],
                        i % 2 ? 'upi' : 'cash',
                        users.reception,
                        today + 'T03:00:00Z'
                    ]));
                await tx.query("insert into renewal_requests(gym_id,member_id,plan_id) values($1,$2,$3)", [
                    id,
                    people[1].id,
                    primary
                ]);
                const prior = randomUUID();
                await tx.query('insert into memberships(id,gym_id,member_id,plan_id,starts,ends,amount) values($1,$2,$3,$4,$5,$6,0)', [
                    prior,
                    id,
                    people[2].id,
                    primary,
                    dates(today, -80),
                    dates(today, -51)
                ]);
                await tx.query("insert into membership_renewal_transactions(id,gym_id,member_id,previous_term,renewed_term,payment_id,discount,paid,outstanding,method,notes,actor) select p.membership_id,p.gym_id,p.member_id,$1,p.membership_id,p.id,0,p.amount,0,p.method,'Sample renewal reference',p.recorded_by from payments p where p.membership_id=$2", [
                    prior,
                    terms[2][0]
                ]);
                await insert(tx, 'expenses', [
                    'gym_id',
                    'description',
                    'amount',
                    'category',
                    'created_at'
                ], [
                    [
                        id,
                        'Facility rent',
                        2500000,
                        'rent',
                        today + 'T03:00:00Z'
                    ],
                    [
                        id,
                        'Equipment servicing',
                        1000000,
                        'maintenance',
                        today + 'T03:00:00Z'
                    ]
                ]);
                const memberHistory = [
                    ...Array.from({
                        length: 7
                    }, (_, i)=>i + 1),
                    ...Array.from({
                        length: 15
                    }, (_, i)=>i + 12),
                    31,
                    33,
                    35
                ];
                const visits = [
                    ...memberHistory.map((offset)=>[
                            id,
                            member,
                            branch,
                            dates(today, -offset),
                            'qr',
                            users.member
                        ]),
                    ...people.slice(1, key === 'demo-iron' ? 43 : 8).map((p, i)=>[
                            id,
                            p.id,
                            i % 4 ? branch : second,
                            today,
                            'manual',
                            users.reception
                        ]),
                    ...people.slice(1, 16).flatMap((p, i)=>Array.from({
                            length: 6
                        }, (_, j)=>[
                                id,
                                p.id,
                                branch,
                                dates(today, -(j + 1 + i % 4)),
                                'manual',
                                users.reception
                            ]))
                ];
                await insert(tx, 'attendance', [
                    'gym_id',
                    'member_id',
                    'branch_id',
                    'attendance_date',
                    'source',
                    'recorded_by',
                    'recorded_at'
                ], visits.map((row)=>[
                        ...row,
                        row[3] + 'T03:30:00Z'
                    ]));
                await tx.query('update attendance_streaks set longest_streak=15 where gym_id=$1 and member_id=$2', [
                    id,
                    member
                ]);
                await insert(tx, 'member_achievements', [
                    'gym_id',
                    'member_id',
                    'milestone'
                ], [
                    ...[
                        3,
                        7,
                        15
                    ].map((n)=>[
                            id,
                            member,
                            n
                        ]),
                    [
                        id,
                        people[1].id,
                        3
                    ]
                ]);
                await insert(tx, 'notifications', [
                    'gym_id',
                    'member_id',
                    'message'
                ], [
                    [
                        id,
                        member,
                        'Your Consistency Champion badge is unlocked.'
                    ],
                    [
                        id,
                        member,
                        'Your coach assigned a full-body strength plan.'
                    ]
                ]);
                await insert(tx, 'coaching_plans', [
                    'gym_id',
                    'member_id',
                    'kind',
                    'title',
                    'content',
                    'exercise_items'
                ], [
                    [
                        id,
                        member,
                        'workout',
                        'Full-body strength',
                        'Warm up for five minutes. Rest as needed between sets.',
                        JSON.stringify([
                            {
                                name: 'Goblet squat',
                                sets: '3',
                                reps: '10',
                                rest: '90 seconds',
                                difficulty: 'Beginner',
                                instructions: 'Keep chest upright and drive knees out.'
                            },
                            {
                                name: 'Dumbbell row',
                                sets: '3',
                                reps: '12',
                                rest: '60 seconds',
                                difficulty: 'Beginner',
                                instructions: 'Pull elbow toward hip without twisting torso.'
                            }
                        ])
                    ],
                    [
                        id,
                        member,
                        'diet',
                        'Balanced training days',
                        'Build regular meals around protein, grains and vegetables. Keep water handy.',
                        '[]'
                    ],
                    [
                        id,
                        member,
                        'progress',
                        'Training check-in',
                        'Improved squat technique and controlled tempo over three training sessions.',
                        '[]'
                    ],
                    [
                        id,
                        people[1].id,
                        'workout',
                        'Upper body hypertrophy',
                        'Focus on controlled eccentric reps across compound pushes and pulls.',
                        JSON.stringify([
                            {
                                name: 'Barbell Bench Press',
                                sets: '4',
                                reps: '8',
                                rest: '120 seconds',
                                difficulty: 'Intermediate',
                                instructions: 'Retract shoulder blades and touch mid-chest.'
                            },
                            {
                                name: 'Seated Cable Row',
                                sets: '3',
                                reps: '12',
                                rest: '75 seconds',
                                difficulty: 'Beginner',
                                instructions: 'Squeeze shoulder blades together for one second.'
                            },
                            {
                                name: 'Overhead Dumbbell Press',
                                sets: '3',
                                reps: '10',
                                rest: '90 seconds',
                                difficulty: 'Intermediate',
                                instructions: 'Brace core and press straight overhead.'
                            },
                            {
                                name: 'Face Pulls',
                                sets: '3',
                                reps: '15',
                                rest: '60 seconds',
                                difficulty: 'Beginner',
                                instructions: 'Pull rope toward forehead with high elbows.'
                            }
                        ])
                    ],
                    [
                        id,
                        people[2].id,
                        'workout',
                        'Lower body & conditioning',
                        'Prioritize hip hinge mechanics followed by steady conditioning.',
                        JSON.stringify([
                            {
                                name: 'Romanian Deadlift',
                                sets: '4',
                                reps: '8',
                                rest: '120 seconds',
                                difficulty: 'Intermediate',
                                instructions: 'Hinge at hips with a flat back and soft knees.'
                            },
                            {
                                name: 'Walking Lunges',
                                sets: '3',
                                reps: '12 each',
                                rest: '75 seconds',
                                difficulty: 'Beginner',
                                instructions: 'Step long enough to keep front shin vertical.'
                            },
                            {
                                name: 'Kettlebell Swing',
                                sets: '3',
                                reps: '15',
                                rest: '60 seconds',
                                difficulty: 'Intermediate',
                                instructions: 'Snap hips explosively; arms stay relaxed.'
                            },
                            {
                                name: 'Plank Hold',
                                sets: '3',
                                duration: '45 seconds',
                                rest: '45 seconds',
                                difficulty: 'Beginner',
                                instructions: 'Keep glutes and ribs braced in one line.'
                            }
                        ])
                    ]
                ]);
                await insert(tx, 'training_sessions', [
                    'gym_id',
                    'member_id',
                    'trainer_id',
                    'starts_at',
                    'duration_minutes',
                    'status',
                    'note'
                ], [
                    [
                        id,
                        member,
                        users.trainer,
                        new Date(Date.now() + 2 * 3600000).toISOString(),
                        45,
                        'scheduled',
                        'Technique review & squat depth check'
                    ],
                    [
                        id,
                        people[1].id,
                        users.trainer,
                        new Date(Date.now() - 3 * 3600000).toISOString(),
                        45,
                        'completed',
                        'Upper body hypertrophy & mobility warm-up'
                    ],
                    [
                        id,
                        people[2].id,
                        users.trainer,
                        new Date(Date.now() + 4 * 3600000).toISOString(),
                        60,
                        'scheduled',
                        'Posterior chain progression & conditioning'
                    ],
                    [
                        id,
                        people[3].id,
                        users.trainer,
                        new Date(Date.now() + 6 * 3600000).toISOString(),
                        45,
                        'scheduled',
                        'Core stability & beginner form onboarding'
                    ]
                ]);
                await insert(tx, 'demo_member_feedback', [
                    'gym_id',
                    'member_id',
                    'trainer_id',
                    'rating',
                    'category',
                    'message',
                    'reply'
                ], [
                    [
                        id,
                        member,
                        users.trainer,
                        5,
                        'workout',
                        'The tempo cues on goblet squats really helped my knee tracking today.',
                        'Great progress! We will add 2.5 kg next week.'
                    ],
                    [
                        id,
                        people[1].id,
                        users.trainer,
                        5,
                        'session',
                        'Morning upper body session felt well-paced and shoulder mobility is improving.',
                        ''
                    ],
                    [
                        id,
                        people[2].id,
                        users.trainer,
                        4,
                        'diet',
                        'Meal timings around evening workouts feel sustainable so far.',
                        'Keep hydration steady before 6 PM sessions.'
                    ]
                ]);
                const rewardId = randomUUID();
                await tx.query("insert into rewards(id,gym_id,title,description,milestone) values($1,$2,'Guest training pass','Bring a friend to one sample training session.',3)", [
                    rewardId,
                    id
                ]);
                await tx.query("insert into reward_redemptions(gym_id,reward_id,member_id) values($1,$2,$3)", [
                    id,
                    rewardId,
                    people[1].id
                ]);
                await insert(tx, 'audit_logs', [
                    'gym_id',
                    'actor',
                    'action',
                    'subject'
                ], [
                    [
                        id,
                        users.owner,
                        'membership.renewed',
                        terms[0][0]
                    ],
                    [
                        id,
                        users.reception,
                        'payment.collected',
                        terms[0][0]
                    ]
                ]);
                await tx.query("insert into club_campaigns(gym_id,title,description,starts,ends,active,coupon) values($1,'Training induction','A sample coaching induction for new members.', $2,$3,true,'DEMO-START')", [
                    id,
                    today,
                    dates(today, 14)
                ]);
                await tx.query("insert into club_website(gym_id,draft,published) values($1,$2,$2)", [
                    id,
                    JSON.stringify({
                        businessName: name,
                        headline: 'Build strength today.',
                        about: 'Fictional club content for the isolated demo.',
                        trialEnabled: true
                    })
                ]);
                await tx.query("insert into club_enquiries(gym_id,name,email,topic,message) values($1,'Riya Bose','riya@example.test','trial','I would like to try an evening strength session.')", [
                    id
                ]);
                await tx.query("insert into club_admissions(gym_id,plan_id,name,email,phone,joining_date,method,quoted_amount) values($1,$2,'Nikhil Sen','nikhil@example.test','+1 202-555-0140',$3,'cash',100000)", [
                    id,
                    primary,
                    dates(today, 2)
                ]);
                await tx.query("insert into support_tickets(gym_id,subject,message) values($1,'Sample QR printer setup','Please share the reception display setup instructions.')", [
                    id
                ]);
                gyms.push({
                    id,
                    slug,
                    name,
                    timezone,
                    key,
                    users,
                    member,
                    branch
                });
            }
            await tx.exec('select public.enqueue_renewal_reminders()');
        });
        const tables = {};
        const { rows } = await engine.query("select table_name,column_name from information_schema.columns where table_schema='public'");
        for (const row of rows)(tables[row.table_name] ??= new Set()).add(row.column_name);
        return {
            image: await engine.dumpDataDir('gzip'),
            gyms,
            admin,
            tables
        };
    } finally{
        await engine.close();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/LocalDemo.worker.mjs [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$electric$2d$sql$2f$pglite$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@electric-sql/pglite/dist/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$electric$2d$sql$2f$pglite$2f$dist$2f$chunk$2d$GE4YWJAD$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__d__as__PGlite$3e$__ = __turbopack_context__.i("[project]/node_modules/@electric-sql/pglite/dist/chunk-GE4YWJAD.js [app-client] (ecmascript) <export d as PGlite>");
var __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$actions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/demo/actions.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$seed$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/demo/seed.mjs [app-client] (ecmascript)");
;
;
;
const databaseName = 'fitstreak-fictional-demo-v1';
async function loadMigrations() {
    const response = await fetch('/api/demo-migrations');
    if (!response.ok) throw new Error('Failed to load demo database migrations.');
    const data = await response.json();
    return data.migrations;
}
let storage;
let group;
let queue = Promise.resolve();
function openStorage() {
    return new Promise((resolve, reject)=>{
        const request = indexedDB.open(databaseName, 1);
        request.onupgradeneeded = ()=>request.result.createObjectStore('workspace');
        request.onsuccess = ()=>resolve(request.result);
        request.onerror = ()=>reject(request.error);
    });
}
async function snapshot(value, key = 'current') {
    storage ??= openStorage().catch((error)=>{
        storage = undefined;
        throw error;
    });
    const db = await storage;
    return new Promise((resolve, reject)=>{
        const transaction = db.transaction('workspace', value ? 'readwrite' : 'readonly');
        const store = transaction.objectStore('workspace');
        const request = value ? store.put(value, 'current') : store.get(key);
        if (value) store.put(value.version, 'version');
        transaction.oncomplete = ()=>resolve(request.result);
        transaction.onabort = ()=>reject(transaction.error);
    });
}
async function withWorkspace(action) {
    // Serialize writes across tabs so each write starts from the latest committed image.
    return navigator.locks.request(databaseName, async ()=>{
        try {
            const version = await snapshot(undefined, 'version');
            if (!group || group.version !== version) {
                let saved = await snapshot();
                if (!saved) {
                    const migrationSql = await loadMigrations();
                    const template = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$seed$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeTemplate"])(migrationSql, ()=>crypto.randomUUID());
                    saved = {
                        template,
                        version: crypto.randomUUID()
                    };
                    await snapshot(saved);
                }
                await group?.engine.close();
                group = undefined;
                const engine = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$electric$2d$sql$2f$pglite$2f$dist$2f$chunk$2d$GE4YWJAD$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__d__as__PGlite$3e$__["PGlite"].create({
                    loadDataDir: saved.image ?? saved.template.image
                });
                group = {
                    engine,
                    template: saved.template,
                    version: saved.version
                };
            }
            const [result, change] = await action();
            if (change) {
                const version = crypto.randomUUID();
                if (change === 'reset') {
                    await snapshot({
                        template: group.template,
                        version
                    });
                } else {
                    await snapshot({
                        template: group.template,
                        image: await group.engine.dumpDataDir('gzip'),
                        version
                    });
                    group.version = version;
                }
            }
            return result;
        } catch (error) {
            // Discard the in-memory copy if the transaction or its durable snapshot failed.
            await group?.engine.close();
            group = undefined;
            throw error;
        }
    });
}
async function respond({ path, method, headers, body, selection }) {
    const url = new URL(path, self.location.origin);
    const route = url.pathname.slice('/api/demo/'.length);
    const launching = route === 'launch' && method === 'POST';
    if (!launching && !selection) return [
        401,
        {
            message: 'Launch a demo role to start a session.'
        }
    ];
    if ([
        'touch',
        'exit'
    ].includes(route) && method === 'POST') return [
        204,
        null
    ];
    if (!navigator.locks) return [
        503,
        {
            message: 'Open the browser demo using HTTPS or localhost.'
        }
    ];
    try {
        return await withWorkspace(async ()=>{
            const session = (0, __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$actions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectRole"])(group, launching ? body : selection);
            const identity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$actions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["publicIdentity"])(session, null);
            if (launching || route === 'session' && method === 'GET') return [
                [
                    200,
                    identity
                ]
            ];
            if (route === 'reset' && method === 'POST') return [
                [
                    200,
                    identity
                ],
                'reset'
            ];
            if (!url.pathname.startsWith('/api/demo/rest/v1/') && ![
                'simulate-qr',
                'simulate-reminder',
                'visitor'
            ].includes(route)) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$actions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["reject"])(404, 'Unknown demo action.');
            }
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$actions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["runAction"])(session, url, method, headers, body);
            return [
                result,
                method !== 'GET' ? 'save' : undefined
            ];
        });
    } catch (error) {
        if (error instanceof DOMException) {
            return [
                503,
                {
                    message: 'Browser storage is unavailable or full. Free some space or open the demo in a browser that allows site storage.'
                }
            ];
        }
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$actions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["demoError"])(error);
    }
}
self.onmessage = ({ data: { id, ...request } })=>{
    const task = queue.then(()=>respond(request));
    queue = task.catch(()=>undefined);
    void task.then((result)=>self.postMessage({
            id,
            result
        })).catch((error)=>{
        self.postMessage({
            id,
            result: (0, __TURBOPACK__imported__module__$5b$project$5d2f$demo$2f$actions$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["demoError"])(error)
        });
    });
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=_0rsd78lmjwu-n._.js.map