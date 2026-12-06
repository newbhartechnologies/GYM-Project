import { lazy, Suspense, useEffect, useState } from 'react'
import { ActionForm, Panel, pushToast, SkeletonGrid } from './Public'
import { field, message, money, paise, type Gym } from './model'
import { useWorkspaceBackend, type WorkspaceClient } from './WorkspaceBackend'
const ComparisonBarChart = lazy(() => import('./AttendanceChart').then(module => ({ default: module.ComparisonBarChart })))

export type Tier = { name: string; monthly_paise: number; annual_paise: number | null; trial_days: number; member_limit: number; branch_limit: number; qr_enabled: boolean }
type Subscription = { gym_id: string; plan: string; status: string; trial_ends: string; member_limit: number }
type Ticket = { id: string; gym_id: string; subject: string; message: string; status: string }
type Audit = { id: string; action: string; created_at: string; details: Record<string, unknown> }
type FeatureFlag = { name: string; label: string; description: string; tier: string; enabled: boolean }
async function readPlatform(db:WorkspaceClient,demo:boolean) {
  const results = await Promise.all([
    db!.from('gyms').select('id,name,slug,timezone'),
    db!.from('saas_subscriptions').select('*'),
    db!.from('saas_plans').select('*').order('monthly_paise'),
    db!.from('support_tickets').select('*').order('created_at',{ascending:false}),
    db!.from('platform_audit_logs').select('*').order('created_at',{ascending:false}).limit(50),
    ...(demo?[db!.from('branches').select('id,gym_id,name'),db!.from('demo_feature_flags').select('*').order('name')]:[]),
  ])
  const failed = results.find(r => r.error)
  if (failed?.error) throw failed.error
  const [gyms,subscriptions,tiers,tickets,audit,branches,features] = results.map(r => r.data)
  return { gyms: gyms as Gym[], subscriptions: subscriptions as Subscription[], tiers: tiers as Tier[], tickets: tickets as Ticket[], audit: audit as Audit[],branches:(branches??[]) as {gym_id:string;name:string}[],features:(features??[]) as FeatureFlag[] }
}
export function Platform({ demo, view }: { demo: boolean; view: string }) {
  const {db,rpc}=useWorkspaceBackend()
  const [state,setState] = useState<Awaited<ReturnType<typeof readPlatform>> | null>(null)
  const [error,setError] = useState('')
  const [picked,setPicked] = useState('')
  useEffect(() => {
    if (!db) return
    let live = true
    readPlatform(db,demo).then(result => { if(live) setState(result) }, err => { if(live) setError(message(err)) })
    return () => { live = false }
  },[db,demo])
  if (error) return <p className="notice error" role="alert">{error}</p>
  if (!state) return <SkeletonGrid/>
  const { gyms, subscriptions, tiers, tickets, audit,branches,features } = state
  const gym = gyms.find(g => g.id === picked)
  const subscription = subscriptions.find(s => s.gym_id === picked)
  const tier = tiers.find(t => t.name === picked)
  const activeMrr=subscriptions.filter(s=>s.status==='active').reduce((sum,s)=>sum+(tiers.find(t=>t.name===s.plan)?.monthly_paise??0),0)
  const trialPipeline=subscriptions.filter(s=>s.status==='trial').reduce((sum,s)=>sum+(tiers.find(t=>t.name===s.plan)?.monthly_paise??0),0)
  async function refresh() { setState(await readPlatform(db,demo)) }
  if (view === 'support') return <Panel title="Support tickets">{tickets.length ? tickets.map(t => <article className="nested" key={t.id}>
    <small>{gyms.find(g => g.id === t.gym_id)?.name} · {t.status}</small><h3>{t.subject}</h3><p>{t.message}</p>
    {t.status === 'open' && <ActionForm label="Resolve ticket" success="Support ticket marked resolved." submit={async () => { await rpc('resolve_ticket',{ticket:t.id});await refresh() }}><></></ActionForm>}
  </article>) : <p>No support tickets.</p>}</Panel>
  if (view === 'audit') return <Panel title="Platform activity">{audit.length ? audit.map(a => <p className="listing" key={a.id}>{a.action}<small>{new Date(a.created_at).toLocaleString()}</small></p>) : <p>No admin actions recorded.</p>}</Panel>
  if (view === 'analytics') return <>
    <div className="metric-grid">{[
      ['Monthly recurring revenue', money(activeMrr)],
      ['Trial pipeline MRR', money(trialPipeline)],
      ['Total branches', branches.length],
      ['Resolved tickets', tickets.filter(t=>t.status==='resolved').length],
    ].map(([title,value])=><article className="panel metric" key={String(title)}><p>{String(title)}</p><strong>{String(value)}</strong></article>)}</div>
    <div className="dashboard-grid">
      <Panel title="Subscription revenue by tier (INR)"><Suspense fallback={<div className="skeleton-panel"><div className="skeleton-line"/></div>}>
        <ComparisonBarChart unit="₹" items={tiers.map(t=>({
          label: t.name,
          amount: Math.round(subscriptions.filter(s=>s.plan===t.name&&s.status==='active').length * t.monthly_paise / 100),
        }))}/>
      </Suspense></Panel>
      <Panel title="Branch & account breakdown">
        {gyms.map(g=>{
          const sub=subscriptions.find(s=>s.gym_id===g.id)
          const branchCount=branches.filter(b=>b.gym_id===g.id).length
          return <p className="listing" key={g.id}><span><b>{g.name}</b><small>{sub?.plan} · {sub?.status}</small></span><b>{branchCount} {branchCount===1?'branch':'branches'}</b></p>
        })}
        <p className="listing">Open support tickets <b>{tickets.filter(t=>t.status==='open').length}</b></p>
        <p className="listing">Enabled platform features <b>{features.filter(f=>f.enabled).length} / {features.length}</b></p>
      </Panel>
    </div>
  </>
  if (view === 'subscriptions') return <div className="dashboard-grid"><div><Panel title="Subscription plans">{tiers.length ? tiers.map(t => <p className="listing" key={t.name}>{t.name} · {money(t.monthly_paise)} per month<button className="button secondary" onClick={() => setPicked(t.name)}>Edit</button></p>) : <p>Plan settings are available in the authenticated platform workspace.</p>}</Panel>
    {demo && <Panel title="Feature management">{features.map(f=><div className="listing" key={f.name}><span><b>{f.label}</b><small>{f.tier} tier · {f.description}</small></span><button type="button" className="button secondary" onClick={async()=>{
      try{await rpc('toggle_demo_feature',{feature:f.name,is_enabled:!f.enabled});pushToast(`${f.label} ${!f.enabled?'enabled':'disabled'} in demo.`,'info');await refresh()}
      catch(err){pushToast(message(err),'error')}
    }}>{f.enabled?'Enabled':'Disabled'}</button></div>)}</Panel>}</div>
    {tier && <Panel title={'Edit ' + tier.name}><ActionForm key={tier.name} label="Save plan settings" submit={async v => {
      await rpc('manage_plan',{tier:tier.name,monthly:paise(field(v,'monthly')),annual:field(v,'annual') ? paise(field(v,'annual')) : null,trial:Number(field(v,'trial')),members:Number(field(v,'members')),branches:Number(field(v,'branches')),qr:v.has('qr')})
      await refresh()
    }}><label>Monthly price (₹)<input name="monthly" type="number" min={0} step=".01" required defaultValue={tier.monthly_paise/100}/></label>
      <label>Annual price (₹)<input name="annual" type="number" min={0} step=".01" defaultValue={tier.annual_paise === null ? '' : tier.annual_paise/100}/></label>
      <label>Trial days<input name="trial" type="number" min={1} max={90} required defaultValue={tier.trial_days}/></label>
      <label>New workspace member limit<input name="members" type="number" min={1} required defaultValue={tier.member_limit}/></label>
      <label>Plan branch allowance<input name="branches" type="number" min={1} required defaultValue={tier.branch_limit}/></label>
      <label className="checkbox"><input name="qr" type="checkbox" defaultChecked={tier.qr_enabled}/> Enable QR attendance</label>
    </ActionForm></Panel>}</div>
  return <>{view === 'overview' && <div className="metric-grid">{[
    ['Registered gyms',gyms.length],['Active subscriptions',subscriptions.filter(s=>s.status==='active').length],
    ['Current trials',subscriptions.filter(s=>s.status==='trial' && (!s.trial_ends || Date.parse(s.trial_ends) > new Date().getTime())).length],
    ['Open tickets',tickets.filter(s=>s.status==='open').length],
    ...(demo?[['Total branches',branches.length],['Monthly recurring revenue',money(activeMrr)]]:[]),
  ].map(([title,value])=><article className="panel metric" key={title}><p>{title}</p><strong>{value}</strong></article>)}</div>}
  <div className="dashboard-grid"><Panel title="Registered gyms">{gyms.length ? gyms.map(g => {
    const sub = subscriptions.find(s => s.gym_id===g.id)
    return <div className="listing" key={g.id}><span>{g.name}<small>{sub?.plan} · {sub?.status} · {g.timezone}{demo?' · '+branches.filter(b=>b.gym_id===g.id).length+' branches':''}</small></span><button className="button secondary" onClick={() => setPicked(g.id)}>Manage</button></div>
  }) : <p>No gyms registered.</p>}</Panel>
  {gym && subscription && <Panel title={gym.name}><p>{subscription.plan} · {subscription.status}</p><p>Trial ends {new Date(subscription.trial_ends).toLocaleDateString()}</p>
    {subscription.status === 'trial' && <ActionForm key={'extend-' + picked} label="Extend trial" submit={async v => {
      await rpc('manage_subscription',{g:picked,action:'extend_trial',extra_days:Number(field(v,'days'))});await refresh()
    }}><label>Additional days<input type="number" name="days" min={1} max={90} required/></label></ActionForm>}
    <ActionForm key={'status-' + picked + subscription.status} label={subscription.status === 'suspended' ? 'Restore workspace' : 'Suspend workspace'} submit={async () => {
      await rpc('manage_subscription',{g:picked,action:subscription.status === 'suspended' ? 'restore_trial' : 'suspend'});await refresh()
    }}><label className="checkbox"><input type="checkbox" required/> Confirm access change for {gym.name}</label></ActionForm>
  </Panel>}</div></>
}

export function OwnerSupport({gym}: {gym:Gym}) {
  const {db}=useWorkspaceBackend()
  const [tickets,setTickets] = useState<Ticket[]>([])
  const [subscription,setSubscription] = useState<Subscription | null>(null)
  const [error,setError] = useState('')
  useEffect(() => {
    let live = true
    Promise.all([db!.from('support_tickets').select('*').eq('gym_id',gym.id),db!.from('saas_subscriptions').select('*').eq('gym_id',gym.id).maybeSingle()]).then(([tickets,sub]) => {
      if (!live) return
      if(tickets.error || sub.error) setError(message(tickets.error || sub.error))
      else { setTickets(tickets.data as Ticket[]);setSubscription(sub.data as Subscription | null) }
    })
    return () => { live=false }
  },[db,gym.id])
  return <div className="dashboard-grid"><Panel title="FitStreak subscription">
    {error && <p className="notice error">{error}</p>}
    {subscription ? <><p>{subscription.plan} · {subscription.status}</p><p>Active member limit: {subscription.member_limit}</p><p>Trial end: {new Date(subscription.trial_ends).toLocaleDateString()}</p></> : <p>Loading subscription…</p>}
  </Panel><Panel title="Support"><ActionForm label="Open support ticket" submit={async v => {
    const { data,error } = await db!.from('support_tickets').insert({gym_id:gym.id,subject:field(v,'subject'),message:field(v,'message')}).select().single()
    if(error) throw error
    setTickets(rows => [data as Ticket,...rows])
  }}><label>Subject<input name="subject" minLength={4} maxLength={120} required/></label><label>Message<textarea name="message" minLength={10} maxLength={3000} required/></label></ActionForm>
  {tickets.map(t=><p className="listing" key={t.id}>{t.subject}<small>{t.status}</small></p>)}</Panel></div>
}
