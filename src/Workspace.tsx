import { Activity, BarChart3, Bell, CalendarDays, ChevronRight, CreditCard, Dumbbell, Flame, LayoutDashboard, LogOut, Menu, QrCode, Search, Settings, Trash2, Trophy, Users, Wallet, X } from 'lucide-react'
import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import type { Session } from '@supabase/supabase-js'
import { ActionForm, Panel, pushToast, SkeletonGrid } from './Public'
import { ClubMark } from './Club'
import { brand } from './brand'
import { balance, downloadReport, empty, field, initials, loadGym, localDay, message, milestones, money, roles, shiftDay, type Access, type Data, type Gym, type MemberFeedback, type Role, type StaffProfile } from './model'
import { useWorkspaceBackend } from './WorkspaceBackend'
import { Attendance, Finance, MemberCard, Members } from './Operations'
import { currentTerm, RenewalCenter } from './RenewalCenter'
import { OwnerSupport, Platform } from './Platform'
const Coaching=lazy(()=>import('./Coaching').then(module=>({default:module.Coaching})))
const Reports=lazy(()=>import('./Reports').then(module=>({default:module.Reports})))
const AttendanceChart=lazy(()=>import('./AttendanceChart'))
const ClubManagement=lazy(()=>import('./ClubAdmin').then(module=>({default:module.ClubManagement})))
const ClubInbox=lazy(()=>import('./ClubAdmin').then(module=>({default:module.ClubInbox})))
const DemoOffers=lazy(()=>import('./ClubAdmin').then(module=>({default:module.DemoOffers})))
const CampaignManagement=lazy(()=>import('./ClubAdmin').then(module=>({default:module.CampaignManagement})))

const links = {
  overview: ['Overview', LayoutDashboard], members: ['Members', Users], plans: ['Membership plans', CalendarDays],
  attendance: ['Attendance', Activity], qr: ['QR check-in', QrCode], payments: ['Payments', CreditCard], expenses: ['Expenses', Wallet],
  coaching: ['Coaching', Dumbbell], leaderboard: ['Leaderboard', Trophy], notifications: ['Notifications', Bell], settings: ['Settings', Settings],
  history: ['History', CalendarDays], scan: ['Scan', QrCode], progress: ['Progress', Flame], profile: ['Profile', Users], gyms: ['Gyms', Users],
  support: ['Support tickets', Bell], subscriptions: ['Subscriptions', CreditCard], audit: ['Audit log', Activity],
  rewards: ['Rewards', Trophy],
  website: ['Website management', Settings], admissions: ['Admissions', Users], enquiries: ['Enquiries', Bell],
  offers: ['Offers', Trophy],
  reports: ['Reports', Activity],
  analytics: ['Analytics', BarChart3],
  renewals: ['Membership Renewals', CalendarDays],
} as const
type View = keyof typeof links
const views: Record<Role, View[]> = {
  owner: ['overview','members','plans','admissions','attendance','qr','payments','renewals','expenses','coaching','leaderboard','rewards','enquiries','offers','reports','audit','website','settings','notifications'],
  manager: ['overview','members','admissions','attendance','qr','payments','renewals','enquiries','notifications'],
  reception: ['overview','members','admissions','attendance','qr','payments','renewals','enquiries','notifications'],
  trainer: ['overview','members','coaching','attendance'],
  member: ['overview','history','scan','progress','profile','coaching','leaderboard','rewards','payments','renewals','notifications','offers'],
  'super-admin': ['overview','gyms','subscriptions','analytics','support','audit'],
}
export type Context = { gym: Gym; role: Role; data: Data; demo: boolean; reload: () => Promise<void>; memberId?: string; logo?: string; staffProfiles: StaffProfile[]; feedback: MemberFeedback[] }
export function Workspace({ role, gym, demo = false, session, access = [], onSelect, onLogout, demoControls, demoMember }: {
  role: Role; gym: Gym; demo?: boolean; session?: Session; access?: Access[]; onSelect?: (id: string) => void; onLogout?: () => Promise<void>; demoControls?: ReactNode; demoMember?:string
}) {
  const {db,rpc}=useWorkspaceBackend()
  const location = useLocation()
  const navigate = useNavigate()
  const base = demo ? (location.pathname.startsWith('/demo/')?'/demo/'+role:'/'+role+'/dashboard') : role==='owner'?'/admin':role==='super-admin'?'/platform-admin':'/' + role
  const segment = location.pathname.slice(base.length).split('/')[1]
  const view = (!segment||segment==='dashboard'?'overview':segment) as View
  const query = demo ? (base.startsWith('/demo/')?'?gym='+gym.slug:'?demo=1') : ''
  const href = (to: View) => base + (to === 'overview' ? '' : '/' + to) + query
  const [data, setData] = useState<Data>(empty)
  const [staffProfiles, setStaffProfiles] = useState<StaffProfile[]>([])
  const [feedback, setFeedback] = useState<MemberFeedback[]>([])
  const [loading, setLoading] = useState(role!=='super-admin')
  const [error, setError] = useState('')
  const [menu, setMenu] = useState(false)
  const [compact,setCompact]=useState(false)
  const [logo,setLogo]=useState<string>()
  useEffect(()=>{
    if(demo || gym.slug!==brand.slug) return
    let live=true
    rpc<{content:{logo?:string}} | null>('get_transformation_website').then(result=>{
      if(live) setLogo(result?.content.logo)
    },()=>undefined)
    return ()=>{live=false}
  },[demo,gym.slug,rpc])
  async function loadExtras() {
    if (!demo || !db || role === 'super-admin') return
    const [profiles, fb] = await Promise.all([
      db.from('demo_staff_profiles').select('*').eq('gym_id', gym.id),
      ['owner','trainer','member'].includes(role)
        ? db.from('demo_member_feedback').select('*').eq('gym_id', gym.id).order('created_at', { ascending: false })
        : Promise.resolve({ data: [], error: null }),
    ])
    if (!profiles.error && profiles.data) setStaffProfiles(profiles.data as StaffProfile[])
    if (!fb.error && fb.data) setFeedback(fb.data as MemberFeedback[])
  }
  async function reload() {
    if (role === 'super-admin') return
    const [result] = await Promise.all([loadGym(gym.id,db), loadExtras()])
    setData(result)
  }
  useEffect(() => {
    if (role === 'super-admin') return
    let live = true
    async function refresh() {
      try {
        const result = await loadGym(gym.id,db)
        let nextProfiles: StaffProfile[] = []
        let nextFeedback: MemberFeedback[] = []
        if (demo && db) {
          const [profiles, fb] = await Promise.all([
            db.from('demo_staff_profiles').select('*').eq('gym_id', gym.id),
            ['owner','trainer','member'].includes(role)
              ? db.from('demo_member_feedback').select('*').eq('gym_id', gym.id).order('created_at', { ascending: false })
              : Promise.resolve({ data: [], error: null }),
          ])
          if (!profiles.error && profiles.data) nextProfiles = profiles.data as StaffProfile[]
          if (!fb.error && fb.data) nextFeedback = fb.data as MemberFeedback[]
        }
        if (live) { setData(result);setStaffProfiles(nextProfiles);setFeedback(nextFeedback);setError('') }
      } catch (err) {
        if (live) setError(message(err))
      } finally {
        if (live) setLoading(false)
      }
    }
    void refresh()
    const timer = role === 'owner' || role === 'reception' || role==='manager' ? setInterval(() => {
      if (document.visibilityState === 'visible' && navigator.onLine) void refresh()
    }, 45000) : undefined
    return () => { live = false;clearInterval(timer) }
  }, [gym.id, db, role, demo])
  const allowed = views[role]
  const memberId = demo ? demoMember : data.members.find(m => m.user_id === session?.user.id)?.id
  const context = { data, role, gym, demo, reload, memberId, logo, staffProfiles, feedback }
  const inbox=data.notifications.filter(n=>!n.cancelled_at)
  const unread=inbox.filter(n=>!data.notification_reads.some(r=>r.notification_id===n.id)).length
  const today = localDay(gym.timezone)
  const title = allowed.includes(view) ? links[view][0] : 'Page unavailable'
  const mobile = role === 'member' ? allowed.slice(0,5) : allowed.slice(0,4)
  return <div className={compact?'workspace compact':'workspace'}>
    <aside className={menu ? 'sidebar open' : 'sidebar'}><div className="sidebar-brand"><ClubMark logo={logo} name={role==='super-admin'?'Newbhar Technologies':demo?brand.name:gym.name}/><button className="menu-button icon-button" aria-label="Close sidebar" onClick={() => setMenu(false)}><X/></button></div>
      <div className="gym-chip"><div className="avatar">{initials(role === 'super-admin' ? 'Newbhar' : gym.name)}</div><div><b>{role === 'super-admin' ? 'Newbhar Technologies' : gym.name}</b><small>{roles[role]}</small></div></div>
      <nav aria-label="Workspace navigation">{allowed.map(k => { const [label, Icon] = links[k]; return <NavLink end={k === 'overview'} key={k} to={href(k)} aria-label={label} title={label} onClick={() => setMenu(false)}><Icon size={18}/><span>{label}{k==='notifications'&&unread>0?' ('+unread+')':''}</span></NavLink> })}</nav>
      <div className="sidebar-end">{demo ? <Link to="/">Back to Transformation Fitness & Gym <ChevronRight size={16}/></Link> : <><Link to="/contact">Help & support</Link><button className="button secondary" onClick={async () => { await onLogout?.(); navigate('/login') }}><LogOut size={16}/> Sign out</button></>}</div>
    </aside>
    <div className="work-body">
      <header className="work-top"><button className="menu-button icon-button" aria-label="Open sidebar" aria-expanded={menu} onClick={() => setMenu(!menu)}><Menu/></button><button className="desktop-sidebar-toggle icon-button" aria-label={compact?'Expand sidebar':'Collapse sidebar'} aria-pressed={compact} onClick={()=>setCompact(!compact)}><Menu size={18}/></button><span className="breadcrumb">{roles[role]} <ChevronRight size={14}/> {title}</span>
        {!demo && access.length > 1 && <label className="switches">Workspace<select value={gym.id} onChange={e => onSelect?.(e.target.value)}>{access.map(a => <option key={a.gym_id} value={a.gym_id}>{a.gyms.name}</option>)}</select></label>}
      </header>
      <main className="work-main">
        {demo && <div className="notice demo-notice">DEMO MODE — You are exploring a sample gym. Changes will not affect real data.</div>}
        {demoControls}
        <div className="work-heading"><div><span className="eyebrow">{role === 'super-admin' ? 'PLATFORM ADMINISTRATION' : gym.name}</span>
          <h1>{view === 'overview' ? role === 'member' ? `Welcome, ${data.members.find(m => m.id === memberId)?.name.split(' ')[0] ?? 'member'}` : role === 'owner' ? 'Gym overview' : roles[role] + ' overview' : title}</h1>
          <p>{view === 'overview' ? new Intl.DateTimeFormat('en-IN',{ dateStyle: 'full', timeZone: gym.timezone }).format(new Date()) : ''}</p></div>
          {view === 'overview' && role === 'member' && <Link className="button primary" to={href('scan')}><QrCode size={18}/> QR Check-in</Link>}
          {view === 'overview' && ['owner','reception','manager'].includes(role) && <Link className="button primary" to={href('members')}><Users size={18}/> Manage members</Link>}
        </div>
        {error ? <p className="notice error" role="alert">{error}</p> : loading && role !== 'super-admin' ? <SkeletonGrid/> :
          !allowed.includes(view) ? <Link to={href('overview')}>Return to overview</Link> :
          role === 'super-admin' ? <Platform key={view} demo={demo} view={view}/> :
          view === 'overview' ? role === 'member' ? <MemberOverview {...context}/> : <Overview {...context} today={today} href={href}/> :
          view === 'members' ? <Members {...context} exportRows={() => downloadReport('fitstreak-members.csv',[['ID','Name','Phone','Status'],...data.members.map(m => [m.id,m.name,m.phone,m.status])])}/> :
          view === 'website' ? <Suspense fallback={<SkeletonGrid/>}><ClubManagement gym={gym} demo={demo}/></Suspense> :
          view === 'reports' || view === 'audit' ? <Suspense fallback={<SkeletonGrid/>}><Reports key={view} {...context} view={view}/></Suspense> :
          view === 'renewals' ? <RenewalCenter {...context}/> :
          view === 'offers' ? role==='owner'?<Suspense fallback={<SkeletonGrid/>}><CampaignManagement gym={gym} demo={demo} plans={data.plans}/></Suspense>:demo?<Suspense fallback={<SkeletonGrid/>}><DemoOffers gym={gym}/></Suspense>:<Panel title="Membership offers"><Link className="button primary" to="/offers">View current offers <ChevronRight size={16}/></Link></Panel> :
          view === 'admissions' || view === 'enquiries' ? <Suspense fallback={<SkeletonGrid/>}><ClubInbox key={view} gym={gym} demo={demo} kind={view} reload={reload} plans={data.plans}/></Suspense> :
          ['attendance','qr','history','scan','progress'].includes(view) ? <Attendance {...context} view={view}/> :
          ['plans','payments','expenses'].includes(view) ? <Finance {...context} view={view}/> :
          view === 'coaching' ? <Suspense fallback={<SkeletonGrid/>}><Coaching {...context}/></Suspense> : view === 'leaderboard' ? <Leaderboard {...context}/> : view === 'rewards' ? <Rewards {...context}/> :
          view === 'notifications' ? <Panel title={`Inbox · ${unread} unread`}>{inbox.length?inbox.map(n=><div className="listing" key={n.id}><span>{n.message}</span>
            {!data.notification_reads.some(r=>r.notification_id===n.id)&&<ActionForm label="Mark as read" success="" submit={async()=>{await rpc('mark_notification_read',{g:gym.id,n:n.id});await reload()}}><></></ActionForm>}
          </div>):<p>You’re all caught up.</p>}</Panel> :
          view === 'settings' ? <SettingsView {...context}/> : (() => {
            const current = data.members.find(m => m.id === memberId)
            const coach = staffProfiles.find(s => s.user_id === current?.trainer_id)
            return <Panel title="Membership profile"><p>{current?.name ?? 'No linked member record.'}</p>{memberId && <p>Member ID <code>{memberId}</code></p>}
              {current?.trainer_id && <p>Assigned trainer: <b>{coach ? `${coach.name} · ${coach.specialty}` : current.trainer_id}</b></p>}
              {memberId && <ActionForm label="Save notification preference" submit={async v => { await rpc('set_renewal_reminders',{g:gym.id,enabled:v.has('reminders')});await reload() }}>
                <label className="checkbox"><input type="checkbox" name="reminders" defaultChecked={current?.renewal_reminders ?? true}/> Receive in-app renewal and expiry reminders</label>
              </ActionForm>}</Panel>
          })()}
      </main>
      <nav className="bottom-nav" aria-label="Mobile shortcuts">{mobile.map(k => { const [label, Icon] = links[k]; return <NavLink end={k === 'overview'} key={k} to={href(k)}><Icon size={19}/><span>{role === 'member' && k === 'overview' ? 'Home' : label}</span></NavLink> })}</nav>
    </div>
  </div>
}
function Overview({ data, role, today, gym, href }: Context & { today: string; href: (view: View) => string }) {
  const active = data.members.filter(m => m.status === 'active' && data.memberships.some(t => t.member_id === m.id && t.starts <= today && t.ends >= today)).length
  const visits = data.attendance.filter(a => a.attendance_date === today).length
  const collectedToday=data.payments.filter(p=>localDay(gym.timezone,new Date(p.created_at))===today).reduce((sum,p)=>sum+p.amount,0)
  const refundedToday=data.payment_refunds.filter(p=>localDay(gym.timezone,new Date(p.created_at))===today).reduce((sum,p)=>sum+p.amount,0)
  const revenue = data.payments.filter(p => localDay(gym.timezone,new Date(p.created_at)).startsWith(today.slice(0,7))).reduce((sum,p) => sum + p.amount,0)
    -data.payment_refunds.filter(p=>localDay(gym.timezone,new Date(p.created_at)).startsWith(today.slice(0,7))).reduce((sum,p)=>sum+p.amount,0)
  const expenses = data.expenses.filter(e => e.created_at && localDay(gym.timezone,new Date(e.created_at)).startsWith(today.slice(0,7))).reduce((sum,e) => sum + (e.amount ?? 0),0)
  const outstanding = data.memberships.reduce((sum,t) => sum + balance(t,data.payments,data.payment_refunds),0)
  const nextWeek = shiftDay(today,7)
  const latestEnds = data.memberships.reduce<Record<string,string>>((result,term) => {
    if (!result[term.member_id] || result[term.member_id] < term.ends) result[term.member_id]=term.ends
    return result
  },{})
  const upcoming = data.members.filter(m => m.status === 'active' && latestEnds[m.id] >= today && latestEnds[m.id] <= nextWeek)
    .sort((a,b) => latestEnds[a.id].localeCompare(latestEnds[b.id]))
  const expired = data.members.filter(m => latestEnds[m.id] && latestEnds[m.id] < today).length
  const admissions = data.members.filter(m => m.created_at && localDay(gym.timezone,new Date(m.created_at)).startsWith(today.slice(0,7))).length
  const todaySessions = data.training_sessions.filter(s => localDay(gym.timezone, new Date(s.starts_at)) === today)
  const metrics = role === 'trainer' ? [['Assigned members', data.members.length, Users], ['Check-ins today', visits, Activity], ["Today's sessions", todaySessions.length, CalendarDays]] :
    [['Total members',data.members.length,Users],['Active memberships',active,CalendarDays],['Check-ins today',visits,Activity],
      [role === 'owner' ? 'Monthly revenue' : 'Outstanding fees',money(role === 'owner' ? revenue : outstanding),CreditCard]] as const
  const history = Array.from({ length: 7 }, (_, i) => {
    const date = shiftDay(today,i-6)
    return { day: date.slice(5), visits: data.attendance.filter(a => a.attendance_date === date).length }
  })
  return <><div className="metric-grid">{metrics.map(([label,value,Icon]) => <article className="panel metric" key={String(label)}>{typeof Icon !== 'string' && typeof Icon !== 'number' && <Icon size={21}/>}<p>{String(label)}</p><strong>{String(value)}</strong></article>)}</div>
  <div className="dashboard-grid"><Panel title="Attendance trends"><p>Verified check-ins over the past 7 days</p><Suspense fallback={<div className="skeleton-panel"><div className="skeleton-line"/></div>}><AttendanceChart history={history}/></Suspense></Panel>
    <Panel title={role === 'owner' ? 'Monthly operating income' : role === 'trainer' ? 'Daily training timetable' : 'Recent attendance'}>{role === 'owner' ? <>
      <p className="listing">Today’s net receipts <b>{money(collectedToday-refundedToday)}</b></p><p className="listing">Monthly net receipts <b>{money(revenue)}</b></p><p className="listing">Monthly expenses <b>{money(expenses)}</b></p><p className="listing">Monthly profit (net operating income) <b>{money(revenue-expenses)}</b></p><Link className="text-link" to={href('reports')}>View reports <ChevronRight size={16}/></Link>
    </> : role === 'trainer' ? <>{todaySessions.length ? [...todaySessions].sort((a,b)=>a.starts_at.localeCompare(b.starts_at)).map(s => <p className="listing" key={s.id}><span>{data.members.find(m=>m.id===s.member_id)?.name ?? 'Member'}<small>{s.note || 'Training session'} · {s.status}</small></span><small>{new Intl.DateTimeFormat('en-IN',{timeStyle:'short',timeZone:gym.timezone}).format(new Date(s.starts_at))}</small></p>) : <p>No training sessions scheduled today.</p>}<Link className="text-link" to={href('coaching')}>Open coaching & timetable <ChevronRight size={16}/></Link></> : <>{data.attendance.length ? [...data.attendance].sort((a,b) => b.attendance_date.localeCompare(a.attendance_date)).slice(0,5).map(a => <p className="listing" key={a.id}>{data.members.find(m => m.id === a.member_id)?.name ?? 'Member'}<small>{a.attendance_date}</small></p>) : <p>No visits recorded.</p>}<Link className="text-link" to={href('attendance')}>View attendance <ChevronRight size={16}/></Link></>}</Panel></div>
    {role !== 'trainer' && <div className="dashboard-grid"><Panel title="Upcoming renewals">{upcoming.length ? upcoming.slice(0,7).map(m => <p className="listing" key={m.id}>{m.name}<small>{latestEnds[m.id]}</small></p>) : <p>No memberships expire in the next seven days.</p>}</Panel>
      <Panel title="Membership snapshot"><p className="listing">New members this month <b>{admissions}</b></p><p className="listing">Expired memberships <b>{expired}</b></p><p className="listing">Outstanding fees <b>{money(outstanding)}</b></p>{role === 'owner' && <p className="listing">Trainer accounts <b>{data.gym_users.filter(u => u.role === 'trainer').length}</b></p>}{role==='reception'&&<><p className="listing">Today’s admissions <b>{data.members.filter(m=>m.created_at&&localDay(gym.timezone,new Date(m.created_at))===today).length}</b></p><p className="listing">Today’s collected payments <b>{money(collectedToday)}</b></p></>}</Panel></div>}
  </>
}
function MemberOverview(props: Context) {
  const { data, memberId, gym, staffProfiles } = props
  const today = localDay(gym.timezone)
  const term = currentTerm(data.memberships.filter(t=>t.member_id===memberId),today)
  const daysRemaining = term ? Math.max(0,Math.round((Date.parse(term.ends)-Date.parse(today))/86400000)+1) : 0
  const workout = data.coaching_plans.find(p => p.member_id === memberId && p.kind === 'workout')
  const member=data.members.find(m=>m.id===memberId)
  const plan=data.plans.find(p=>p.id===term?.plan_id)
  const diet=data.coaching_plans.find(p=>p.member_id===memberId && p.kind==='diet')
  const trainer=staffProfiles.find(s=>s.user_id===member?.trainer_id)
  const status=member?.status==='suspended'?'Suspended':member?.status==='archived'?'Archived':!term?'No active membership':term.ends<today?'Expired':term.starts>today?'Scheduled':term.ends===today?'Expires Today':daysRemaining<=8?'Expiring Soon':'Active'
  const duration=term?Math.round((Date.parse(term.ends)-Date.parse(term.starts))/86400000)+1:1
  const renewalPath=location.pathname.startsWith('/demo/')?'/demo/member/renewals?gym='+gym.slug:props.demo?'/member/dashboard/renewals?demo=1':'/member/renewals'
  return <><div className="dashboard-grid"><section className="panel transformation-card"><ClubMark name={gym.name} logo={props.logo}/><h2>Digital membership</h2>{member && <h3>{member.name}</h3>}<strong>{status}</strong>{term && <p>{plan?.name} · {term.starts} – {term.ends} · {daysRemaining} {daysRemaining===1?'day':'days'} remaining</p>}{memberId && <p>Member ID <code>{memberId}</code></p>}{member?.status==='active' && <MemberCard gym={gym.id}/>}
    {term&&<><progress aria-label="Membership validity elapsed" max={duration} value={term.starts>today?0:Math.max(0,duration-daysRemaining)}/>
      {term.starts<=today&&term.ends>today&&<p>Your membership expires in {daysRemaining-1} {daysRemaining===2?'day':'days'}.</p>}
      <p>Outstanding for this term {money(balance(term,data.payments,data.payment_refunds))}</p></>}
    <Link className="text-link" to={renewalPath}>Request Renewal <ChevronRight size={16}/></Link></section><Panel title="Training and nutrition"><p><b>Workout:</b> {workout?.title ?? 'No workout assigned yet.'}</p><p><b>Diet plan:</b> {diet?.title ?? 'No diet plan assigned yet.'}</p>{member?.trainer_id && <p><b>Assigned trainer:</b> {trainer ? `${trainer.name} (${trainer.specialty})` : member.trainer_id}</p>}</Panel></div><Attendance {...props} view="progress"/></>
}
function Leaderboard({ data, gym, memberId, role, reload }: Context) {
  const {rpc}=useWorkspaceBackend()
  const [period,setPeriod] = useState('month')
  const [rows,setRows] = useState<{display_name:string;score:number}[]>([])
  const [error,setError] = useState('')
  useEffect(() => {
    let live = true
    rpc<typeof rows>('leaderboard',{g:gym.id,period}).then(result => { if(live) setRows(result) }, err => { if(live) setError(message(err)) })
    return () => { live = false }
  },[rpc,gym.id,period])
  const ranking = rows
  return <Panel title="Verified attendance rankings"><label>Period<select value={period} onChange={e => {setRows([]);setError('');setPeriod(e.target.value)}}><option value="week">This week</option><option value="month">This month</option><option value="previous_month">Previous month</option></select></label>
    {error && <p className="notice error">{error}</p>}{ranking.length ? ranking.map((r,i) => <p className="listing" key={i}>{ranking.findIndex(row=>row.score===r.score)+1}. {r.display_name}<b>{r.score}</b></p>) : <p>No opted-in members have checked in this period.</p>}
    {role === 'member' && memberId && <ActionForm label="Update participation" submit={async v => { await rpc('set_leaderboard',{g:gym.id,enabled:v.has('enabled')}); await reload(); setRows(await rpc('leaderboard',{g:gym.id,period})) }}>
      <label className="checkbox"><input type="checkbox" name="enabled" defaultChecked={data.members.find(m => m.id === memberId)?.leaderboard}/> Show my first name on the leaderboard</label></ActionForm>}</Panel>
}
function Rewards({data,gym,memberId,role,reload}: Context) {
  const {db,rpc}=useWorkspaceBackend()
  const owner = role === 'owner'
  const available = owner ? data.rewards : data.rewards.filter(r => r.active || data.reward_redemptions.some(d => d.reward_id === r.id && d.member_id === memberId))
  return <div className="dashboard-grid"><Panel title="Milestone rewards">{available.length ? available.map(reward => {
    const eligible = data.member_achievements.some(a => a.member_id === memberId && a.milestone === reward.milestone)
    const redeemed = data.reward_redemptions.find(r => r.reward_id === reward.id && r.member_id === memberId)
    return <article className="nested" key={reward.id}><h3>{reward.title}</h3><p>{reward.description}</p><small>{reward.milestone}-day milestone · {owner ? reward.active ? 'Active' : 'Inactive' : redeemed ? redeemed.fulfilled_at ? 'Fulfilled' : 'Requested' : eligible ? 'Eligible' : 'Locked'}</small>
      {owner && <ActionForm key={String(reward.active)} label={reward.active ? 'Set inactive' : 'Reactivate reward'} submit={async () => {
        const {error} = await db!.from('rewards').update({active:!reward.active}).eq('gym_id',gym.id).eq('id',reward.id)
        if (error) throw error
        await reload()
      }}><></></ActionForm>}
      {!owner && reward.active && eligible && !redeemed && <ActionForm label="Request reward" submit={async () => { await rpc('redeem_reward',{g:gym.id,r:reward.id});await reload() }}><></></ActionForm>}
    </article>
  }) : <p>No rewards are available.</p>}</Panel>
  {owner && <Panel title="Create a reward"><ActionForm label="Create reward" submit={async v => {
    const {error} = await db!.from('rewards').insert({gym_id:gym.id,title:field(v,'title'),description:field(v,'description'),milestone:Number(field(v,'milestone'))})
    if(error) throw error
    await reload()
  }}><label>Reward title<input name="title" required minLength={2} maxLength={120}/></label><label>Description<textarea name="description" required minLength={4} maxLength={300}/></label>
    <label>Milestone<select name="milestone">{milestones.map(([days,name]) => <option value={days} key={days}>{name} · {days} days</option>)}</select></label>
  </ActionForm></Panel>}
  {owner && <Panel title="Redemptions">{data.reward_redemptions.length ? data.reward_redemptions.map(r => <div className="nested" key={r.id}>
    <b>{data.members.find(m => m.id === r.member_id)?.name}</b><p>{data.rewards.find(reward => reward.id === r.reward_id)?.title}</p>
    {r.fulfilled_at ? <small>Fulfilled</small> : <ActionForm label="Mark fulfilled" submit={async () => { await rpc('fulfill_reward',{g:gym.id,r:r.id});await reload() }}><></></ActionForm>}
  </div>) : <p>No redemption requests.</p>}</Panel>}</div>
}
function SettingsView({ gym, demo, data, reload, staffProfiles }: Context) {
  const {db,rpc}=useWorkspaceBackend()
  const [invite,setInvite] = useState('')
  const [branchId,setBranchId]=useState('')
  const [demoPolicy,setDemoPolicy]=useState<Gym|null>(null)
  const policy=demo?demoPolicy:gym
  const [policyError,setPolicyError]=useState('')
  useEffect(()=>{
    if(!demo || !db) return
    let active=true
    db.from('gyms').select('id,name,slug,timezone,renewal_offsets,renewal_whatsapp_template,block_expired_attendance').eq('id',gym.id).single().then(result=>{
      if(!active) return
      if(result.error) setPolicyError(message(result.error))
      else setDemoPolicy(result.data)
    })
    return ()=>{active=false}
  },[db,demo,gym.id])
  const branch=data.branches.find(item=>item.id===branchId)
  return <div className="dashboard-grid"><Panel title="Gym operations"><p>Timezone · {gym.timezone}</p><p>Branches · {data.branches.map(b => b.name).join(', ') || 'None'}</p>
    {!demo && <><p>Joining page</p><Link to={'/join/' + gym.slug}>{location.origin}/join/{gym.slug}</Link></>}
    {<ActionForm label="Add branch" submit={async v => { await rpc('add_branch',{g:gym.id,n:field(v,'name')});await reload() }}>
      <label>New branch name<input name="name" minLength={2} maxLength={100} required/></label></ActionForm>}
    {data.branches.length>0 && <label>Edit branch<select value={branchId} onChange={e=>setBranchId(e.target.value)}><option value="">Select a branch</option>{data.branches.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select></label>}
    {branch && <ActionForm key={branch.id} label="Save branch details" submit={async v=>{
      await rpc('update_branch',{g:gym.id,b:branch.id,n:field(v,'name'),address_text:field(v,'address'),phone_text:field(v,'phone'),opens_at:field(v,'opens')||null,closes_at:field(v,'closes')||null});await reload()
    }}><label>Branch name<input name="name" defaultValue={branch.name} minLength={2} maxLength={100} required/></label>
      <label>Address<input name="address" maxLength={300} defaultValue={branch.address}/></label><label>Phone<input name="phone" type="tel" maxLength={30} defaultValue={branch.phone}/></label>
      <label>Opens<input name="opens" type="time" defaultValue={branch.opens?.slice(0,5)}/></label><label>Closes<input name="closes" type="time" defaultValue={branch.closes?.slice(0,5)}/></label></ActionForm>}
    {policyError?<p className="notice error" role="alert">{policyError}</p>:!policy?<p role="status">Loading renewal settings…</p>:
      <ActionForm label="Save membership renewal policy" submit={v => rpc('configure_renewal_policy',{g:gym.id,offsets:field(v,'offsets').split(',').map(s=>s.trim()).filter(Boolean).map(Number),template:field(v,'template'),block_expired:v.has('block')})}>
        <label>Reminder offsets in days<input name="offsets" defaultValue={(policy.renewal_offsets??[7,3,1,0,-3]).join(', ')}/></label><p>Use positive days before expiry, 0 on the expiry date and negative days after expiry.</p>
        <label>WhatsApp message template<textarea name="template" required minLength={5} maxLength={1200} defaultValue={policy.renewal_whatsapp_template||'Hello [Member Name], your membership at [Gym Name] expires on [Expiry Date].'}/></label>
        <label className="checkbox"><input type="checkbox" name="block" defaultChecked={policy.block_expired_attendance!==false}/> Block check-in after membership expiry</label>
      </ActionForm>}
    {<ActionForm label="Add gym closure" submit={async v => {
      const { error } = await db!.from('gym_holidays').insert({ gym_id:gym.id, starts:field(v,'starts'), ends:field(v,'ends'), reason:field(v,'reason') })
      if(error) throw error
      await reload()
    }}><label>Closure starts<input type="date" name="starts" required/></label><label>Closure ends<input type="date" name="ends" required/></label><label>Reason<input name="reason" required/></label></ActionForm>}
    {data.gym_holidays.map(h => <div className="listing" key={h.id}><span>{h.reason}<small>{h.starts} – {h.ends}</small></span>{demo && <button type="button" className="button secondary" aria-label={`Delete closure ${h.reason}`} onClick={async()=>{
      const {error}=await db!.from('gym_holidays').delete().eq('gym_id',gym.id).eq('id',h.id)
      if(error){pushToast(message(error),'error');return}
      pushToast('Demo closure removed.','info');await reload()
    }}><Trash2 size={15}/></button>}</div>)}</Panel>
    {demo ? <Panel title="Staff and trainers"><p>Fictional staff and trainers in this sample gym. Real invitation emails and WhatsApp alerts are disabled in demo mode.</p>
      {data.gym_users.filter(u=>['owner','manager','reception','trainer'].includes(u.role)).map(staff=>{
        const profile=staffProfiles.find(s=>s.user_id===staff.user_id)
        const assigned=staff.role==='trainer'?data.members.filter(m=>m.trainer_id===staff.user_id).length:0
        return <article className="nested" key={staff.user_id+String(staff.suspended_at)}>
          <div className="actions"><b>{profile?.name ?? roles[staff.role]}</b><span className={`status ${staff.suspended_at?'suspended':'active'}`}>{staff.suspended_at?'Suspended':'Active'}</span></div>
          <p>{roles[staff.role]}{profile?.specialty?` · ${profile.specialty}`:''}{staff.role==='trainer'?` · ${assigned} assigned members`:''}</p>
          {['manager','reception','trainer'].includes(staff.role) && <ActionForm label={staff.suspended_at?'Restore staff access':'Suspend staff access'} submit={async()=>{
            await rpc('set_staff_suspension',{g:gym.id,staff:staff.user_id,suspend:!staff.suspended_at});await reload()
          }}><label className="checkbox"><input type="checkbox" required/> Confirm access change for {profile?.name ?? roles[staff.role]}</label></ActionForm>}
        </article>
      })}
    </Panel> : <Panel title="Staff and member invitations"><ActionForm label="Generate invitation" success="Invitation valid for 24 hours." submit={async v => {
      const role = field(v,'role')
      const code = await rpc<string>('issue_activation',{g:gym.id,r:role,e:field(v,'email'),m:role === 'member' ? field(v,'member') : null})
      setInvite(location.origin + '/join/' + gym.slug + '?code=' + code)
    }}><label>Email<input name="email" type="email" required/></label><label>Role<select name="role"><option value="reception">Receptionist</option><option value="manager">Gym Manager</option><option value="trainer">Trainer</option><option value="member">Member</option></select></label><label>Member record (for member invitations)<select name="member"><option value="">Select a record</option>{data.members.filter(m => !m.user_id).map(m => <option value={m.id} key={m.id}>{m.name}</option>)}</select></label></ActionForm>
    {invite && <label>Share this link with the invited person<input readOnly value={invite} onFocus={e => e.currentTarget.select()}/></label>}
    {data.gym_users.filter(staff=>['manager','reception','trainer'].includes(staff.role)).map(staff=><ActionForm key={staff.user_id+String(staff.suspended_at)} label={staff.suspended_at?'Restore staff access':'Suspend staff access'} submit={async()=>{
      await rpc('set_staff_suspension',{g:gym.id,staff:staff.user_id,suspend:!staff.suspended_at});await reload()
    }}><label className="checkbox"><input type="checkbox" required/> Confirm access change for {roles[staff.role]} {staff.user_id}</label></ActionForm>)}</Panel>}{!demo && <div className="full-span"><OwnerSupport gym={gym}/></div>}</div>
}
export function SearchBox({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return <label className="search"><Search size={18}/><input aria-label={label} placeholder={label} value={value} onChange={e => onChange(e.target.value)}/></label>
}
export function AchievementGrid({ unlocked }: { unlocked: number[] }) {
  return <div className="badge-grid">{milestones.map(([days,title]) => <div className={unlocked.includes(days) ? 'nested badge earned' : 'nested badge'} key={days}><Trophy size={21}/><b>{title}</b><small>{days} days · {unlocked.includes(days) ? 'Unlocked' : 'Locked'}</small></div>)}</div>
}
export function Table({ headers, children }: { headers: string[]; children: ReactNode }) {
  return <div className="table-scroll" tabIndex={0} role="region" aria-label={headers.join(', ')}><table><thead><tr>{headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div>
}
