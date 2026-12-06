import { useEffect, useId, useState } from 'react'
import { CalendarDays, Download, Flame, QrCode, Trash2, Trophy } from 'lucide-react'
import QRCode from 'qrcode'
import { ActionForm, Panel, pushToast } from './Public'
import { balance, field, initials, localDay, message, milestones, money, paise, shiftDay, type Member, type Stats } from './model'
import { useWorkspaceBackend } from './WorkspaceBackend'
import { Link, useLocation } from 'react-router-dom'
import { AchievementGrid, SearchBox, Table, type Context } from './Workspace'
import { ClubMark } from './Club'

function MemberOptions({ members }: { members: Member[] }) {
  return <><option value="">Select member</option>{members.map(m => <option value={m.id} key={m.id}>{m.name}</option>)}</>
}
const weekdays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
export function Members({ data, gym, role, demo, reload, exportRows, staffProfiles }: Context & { exportRows: () => void }) {
  const {db,rpc}=useWorkspaceBackend()
  const [query,setQuery] = useState('')
  const [filter,setFilter] = useState('')
  const [page,setPage] = useState(0)
  const [chosen,setChosen] = useState<string | null>(null)
  const member = data.members.find(m => m.id === chosen)
  const today = localDay(gym.timezone)
  const shown = data.members.filter(m => (!filter || m.status === filter) && [m.name,m.phone,m.id].some(v => v.toLowerCase().includes(query.toLowerCase().trim()))).sort((a,b) => a.name.localeCompare(b.name))
  const pageSize = 8
  const index = Math.min(page,Math.max(0,Math.ceil(shown.length/pageSize)-1))
  const staff = ['owner','manager','reception'].includes(role)
  return <><Panel title={role === 'trainer' ? 'Assigned members' : 'Member directory'}>
    <div className="toolbar"><SearchBox value={query} onChange={v => {setQuery(v);setPage(0)}} label="Search members"/>
      <select aria-label="Filter member status" value={filter} onChange={e => {setFilter(e.target.value);setPage(0)}}><option value="">All statuses</option><option value="active">Active</option><option value="suspended">Suspended</option><option value="archived">Archived</option></select>
      {role === 'owner' && <button className="button secondary" onClick={exportRows}><Download size={16}/> Export CSV</button>}
      {staff && <button className="button primary" onClick={() => setChosen('new')}>Add member</button>}</div>
    {shown.length ? <Table headers={['Member','Status','Membership','Action']}>{shown.slice(index*pageSize,(index+1)*pageSize).map(m => {
      const term = [...data.memberships].filter(t => t.member_id === m.id).sort((a,b) => b.ends.localeCompare(a.ends))[0]
      return <tr key={m.id}><td><div className="member-cell"><span className="avatar">{initials(m.name)}</span><div><b>{m.name}</b><small>{m.phone || m.id.slice(0,8)}</small></div></div></td><td><span className={'status ' + m.status}>{m.status}</span></td><td>{term ? (term.ends < today ? 'Expired ' : 'Ends ') + term.ends : '—'}</td><td><button className="button secondary" onClick={() => setChosen(m.id)}>View</button></td></tr>
    })}</Table> : <p className="empty">No members match your search.</p>}
    {shown.length > pageSize && <div className="toolbar pager"><button className="button secondary" disabled={index === 0} onClick={() => setPage(index-1)}>Previous</button><span>Page {index+1} of {Math.ceil(shown.length/pageSize)}</span><button className="button secondary" disabled={(index+1)*pageSize >= shown.length} onClick={() => setPage(index+1)}>Next</button></div>}
  </Panel>
  {chosen && <div className="dashboard-grid"><Panel title={member?.name ?? 'New admission'}>
    <button className="button secondary" onClick={() => setChosen(null)}>Close profile</button>
    {member && <><p>Member ID <code>{member.id}</code></p><p>{data.attendance.filter(a => a.member_id === member.id).length} verified visits</p></>}
    {staff && (role === 'owner' || !member || member.status === 'active') && <ActionForm key={chosen} label={member ? 'Save member' : 'Add member'} submit={async v => {
      const id = await rpc<string>('save_member',{g:gym.id,m:member?.id ?? null,n:field(v,'name'),ph:field(v,'phone'),st:role === 'owner' ? field(v,'status') : 'active',days:v.getAll('day').map(Number)})
      await reload();setChosen(id)
    }}><label>Name<input name="name" required minLength={2} maxLength={100} defaultValue={member?.name}/></label><label>Phone<input name="phone" type="tel" maxLength={30} defaultValue={member?.phone}/></label>
      {role === 'owner' && <label>Status<select name="status" defaultValue={member?.status ?? 'active'}><option value="active">Active</option><option value="suspended">Suspended</option><option value="archived">Archived</option></select></label>}
      <fieldset><legend>Scheduled workout days</legend><div className="weekday-options">{weekdays.map((day,i) => <label className="checkbox" key={day}><input type="checkbox" name="day" value={i} defaultChecked={(member?.schedule ?? [1,2,3,4,5,6]).includes(i)}/>{day}</label>)}</div></fieldset>
    </ActionForm>}
    {demo && role==='owner' && member && <ActionForm key={'delete-'+member.id} label="Delete demo member" submit={async v=>{
      if(!v.has('confirm')) throw new Error('Confirm the demo deletion.')
      await rpc('delete_demo_member',{g:gym.id,m:member.id});await reload();setChosen(null)
    }}><label className="checkbox"><input name="confirm" type="checkbox" required/> Remove this fictional member</label></ActionForm>}
    {role === 'owner' && member && <ActionForm key={'trainer-' + member.id} label="Assign trainer" submit={async v => { await rpc('assign_trainer',{g:gym.id,m:member.id,t:field(v,'trainer') || null}); await reload() }}>
      <label>Trainer account<select name="trainer" defaultValue={member.trainer_id ?? ''}><option value="">Unassigned</option>{data.gym_users.filter(u => u.role === 'trainer').map(u => {
        const profile = staffProfiles.find(s => s.user_id === u.user_id)
        return <option value={u.user_id} key={u.user_id}>{profile ? `${profile.name}${profile.specialty ? ' · ' + profile.specialty : ''}` : u.user_id}</option>
      })}</select></label>
    </ActionForm>}</Panel>
    {member && <Panel title="Membership history">{data.memberships.filter(t => t.member_id === member.id).map(t => <p className="listing" key={t.id}>{data.plans.find(p => p.id === t.plan_id)?.name ?? 'Membership'}<small>{t.starts} – {t.ends}</small></p>)}
      {staff && member.status === 'active' && <Renewal gym={gym.id} reload={reload} plans={data.plans} memberId={member.id} demo={demo}/>}
      {role === 'owner' && <ActionForm key={'freeze-' + member.id} label="Schedule membership freeze" submit={async v => {
        const { error } = await db!.from('membership_freezes').insert({gym_id:gym.id,member_id:member.id,starts:field(v,'starts'),ends:field(v,'ends'),protects_streak:v.has('protect')})
        if (error) throw error
        await reload()
      }}><label>Freeze starts<input type="date" name="starts" required/></label><label>Freeze ends<input type="date" name="ends" required/></label><label className="checkbox"><input name="protect" type="checkbox" defaultChecked/> Protect streak</label></ActionForm>}
    </Panel>}</div>}</>
}
function Renewal({ gym,reload,plans,memberId,demo }: {gym:string;reload:()=>Promise<void>;plans:Context['data']['plans'];memberId:string;demo:boolean}) {
  const {rpc}=useWorkspaceBackend()
  const [request,setRequest] = useState(() => crypto.randomUUID())
  return <ActionForm label="Activate or renew membership" submit={async v => {
    await rpc(demo&&field(v,'transition')==='upgrade'?'upgrade_demo_plan':'renew_membership',{g:gym,m:memberId,p:field(v,'plan'),request})
    await reload();setRequest(crypto.randomUUID())
  }}><label>Membership plan<select name="plan" required><option value="">Select plan</option>{plans.filter(p => p.active).map(p => <option key={p.id} value={p.id}>{p.name} · {money(p.price)}</option>)}</select></label>
    {demo&&<label>Change type<select name="transition"><option value="renew">Renew after current term</option><option value="upgrade">Upgrade and start today</option></select></label>}
  </ActionForm>
}
export function Finance({ data, gym, role, demo, memberId, reload, view, logo }: Context & { view: string }) {
  const {db,rpc}=useWorkspaceBackend()
  const [refundRequest,setRefundRequest]=useState(()=>crypto.randomUUID())
  const [edit,setEdit] = useState('')
  const [receipt,setReceipt] = useState('')
  const [request,setRequest] = useState(() => crypto.randomUUID())
  const plan = data.plans.find(p => p.id === edit)
  if (view === 'plans') return <div className="dashboard-grid"><Panel title="Membership plans">{data.plans.length ? data.plans.map(p => <div className="listing" key={p.id}><span><b>{p.name}</b><small>{p.days} days · {p.active ? 'Active' : 'Inactive'}</small></span><span>{money(p.price)} <button className="button secondary" onClick={() => setEdit(p.id)}>Edit</button></span></div>) : <p>No membership plans yet.</p>}</Panel>
    {<Panel title={plan ? 'Edit plan' : 'Add plan'}><ActionForm key={edit} label="Save plan" submit={async v => {
      const promo=field(v,'promo')
      const values = { gym_id:gym.id,name:field(v,'name'),days:Number(field(v,'days')),price:paise(field(v,'price')),active:v.has('active'),public_visible:v.has('public'),public_description:field(v,'description'),
        participants:Number(field(v,'participants')),admission_fee:paise(field(v,'admission')),promotional_price:promo?paise(promo):null,offer_starts:field(v,'offer_starts')||null,offer_ends:field(v,'offer_ends')||null }
      const table = db!.from('membership_plans')
      const { error } = await (plan ? table.update(values).eq('gym_id',gym.id).eq('id',plan.id) : table.insert(values))
      if (error) throw error
      await reload()
    }}><label>Name<input name="name" required minLength={2} maxLength={100} defaultValue={plan?.name}/></label><label>Duration (days)<input name="days" type="number" min={1} max={3650} required defaultValue={plan?.days}/></label><label>Regular price (₹)<input name="price" type="number" min={0} step="0.01" required defaultValue={plan ? plan.price/100 : undefined}/></label>
    <label>Admission fee (₹)<input name="admission" type="number" min={0} step=".01" required defaultValue={(plan?.admission_fee??0)/100}/></label>
    <label>Participants<select name="participants" defaultValue={plan?.participants??1}><option value="1">One participant</option><option value="2">Two participants</option></select></label>
    <label>Promotional price (₹)<input name="promo" type="number" min={0} step=".01" defaultValue={plan?.promotional_price==null?'':plan.promotional_price/100}/></label>
    <div className="club-edit-fields"><label>Promo starts<input name="offer_starts" type="date" defaultValue={plan?.offer_starts??''}/></label><label>Promo ends<input name="offer_ends" type="date" defaultValue={plan?.offer_ends??''}/></label></div>
    <label>Public description, facilities and benefits<textarea name="description" maxLength={1200} defaultValue={plan?.public_description}/></label><label className="checkbox"><input type="checkbox" name="active" defaultChecked={plan?.active ?? true}/> Active</label><label className="checkbox"><input type="checkbox" name="public" defaultChecked={plan?.public_visible}/> Publish on the club website</label></ActionForm>{plan && <button className="button secondary back-button" onClick={() => setEdit('')}>Add another plan</button>}</Panel>}</div>
  if (view === 'expenses') return <div className="dashboard-grid"><Panel title="Recorded expenses">{data.expenses.length ? data.expenses.map(e => <div className="listing" key={e.id}><span>{e.description}{e.category && <small>{e.category}</small>}</span><span className="actions"><b>{money(e.amount ?? 0)}</b>{demo && role==='owner' && <button type="button" className="button secondary" aria-label={`Delete expense ${e.description}`} onClick={async()=>{
    const {error}=await db!.from('expenses').delete().eq('gym_id',gym.id).eq('id',e.id)
    if(error){pushToast(message(error),'error');return}
    pushToast('Demo expense removed.','info');await reload()
  }}><Trash2 size={15}/></button>}</span></div>) : <p>No expenses recorded.</p>}</Panel>
    {<Panel title="Record an expense"><ActionForm label="Record expense" submit={async v => {
      const { error } = await db!.from('expenses').insert({gym_id:gym.id,description:field(v,'description'),category:field(v,'category'),amount:paise(field(v,'amount'))})
      if(error) throw error
      await reload()
    }}><label>Description<input name="description" required minLength={2} maxLength={200}/></label><label>Category<select name="category" defaultValue="other">{['rent','utilities','equipment','staff','marketing','maintenance','other'].map(category=><option key={category}>{category}</option>)}</select></label><label>Amount (₹)<input name="amount" type="number" min=".01" step=".01" required/></label></ActionForm></Panel>}</div>
  const terms = data.memberships.filter(t => (role !== 'member' || t.member_id === memberId) && balance(t,data.payments,data.payment_refunds)>0)
  const payments = data.payments.filter(p => role !== 'member' || p.member_id === memberId).sort((a,b) => b.created_at.localeCompare(a.created_at))
  const picked = payments.find(p => p.id === receipt)
  const refunds=data.payment_refunds.filter(r=>r.payment_id===picked?.id)
  const refundable=(picked?.amount??0)-refunds.reduce((sum,r)=>sum+r.amount,0)
  const paidTerm=data.memberships.find(t=>t.id===picked?.membership_id)
  return <><div className="dashboard-grid"><Panel title="Outstanding balances">{terms.length ? terms.map(t => <p className="listing" key={t.id}>{data.members.find(m => m.id === t.member_id)?.name ?? 'Member'}<b>{money(balance(t,data.payments,data.payment_refunds))}</b></p>) : <p>No outstanding balances.</p>}</Panel>
  {role !== 'member' && <Panel title="Collect a fee"><ActionForm label="Record payment" success={demo?'Simulated payment recorded.':'Saved successfully.'} submit={async v => {
    const id = await rpc<string>('collect_payment',{g:gym.id,subscription:field(v,'term'),value:paise(field(v,'amount')),payment_method:field(v,'method'),request})
    await reload();setReceipt(id);setRequest(crypto.randomUUID())
  }}><label>Membership balance<select name="term" required><option value="">Select membership</option>{terms.map(t => <option value={t.id} key={t.id}>{data.members.find(m => m.id === t.member_id)?.name} · {t.starts} · {money(balance(t,data.payments,data.payment_refunds))}</option>)}</select></label><label>Amount (₹)<input name="amount" type="number" min=".01" step=".01" required/></label><label>Method<select name="method"><option value="cash">Cash</option><option value="upi">UPI</option></select></label></ActionForm></Panel>}</div>
  <Panel title="Payment history">{payments.length ? <Table headers={['Date','Member','Amount','Method','Receipt']}>{payments.map(p => <tr key={p.id}><td>{localDay(gym.timezone,new Date(p.created_at))}</td><td>{data.members.find(m => m.id === p.member_id)?.name}</td><td>{money(p.amount)}</td><td>{p.method.toUpperCase()}</td><td><button className="button secondary" onClick={() => setReceipt(p.id)}>View receipt</button></td></tr>)}</Table> : <p>No payments recorded.</p>}</Panel>
  {picked && <section className="panel receipt"><ClubMark name={gym.name} logo={logo}/><h2>Payment receipt</h2><p>{gym.name}</p><p>Reference <code>{picked.id}</code></p><p>{data.members.find(m => m.id === picked.member_id)?.name}</p>
    {paidTerm&&<p>Membership validity {paidTerm.starts} – {paidTerm.ends}</p>}<p>{localDay(gym.timezone,new Date(picked.created_at))} · {picked.method.toUpperCase()}</p><strong>{money(picked.amount)}</strong>
    {refunds.length>0 && <p>Recorded refunds {money(picked.amount-refundable)}</p>}{demo && <p>Fictional demo receipt</p>}<div className="actions"><button className="button primary" onClick={() => window.print()}>Print or save as PDF</button><button className="button secondary" onClick={() => setReceipt('')}>Close</button></div></section>}
  {picked && role==='owner' && refundable>0 && <Panel title={demo?'Simulate a refund':'Record an issued refund'}><ActionForm key={picked.id} label="Save refund record" submit={async v=>{
    await rpc('record_payment_refund',{g:gym.id,p:picked.id,refund_amount:paise(field(v,'amount')),refund_reason:field(v,'reason'),request:refundRequest});await reload();setRefundRequest(crypto.randomUUID())
  }}><p>Use this after returning the money to the member. Refundable balance {money(refundable)}.</p><label>Amount (₹)<input name="amount" type="number" min=".01" max={refundable/100} step=".01" required/></label><label>Reason<input name="reason" minLength={4} maxLength={300} required/></label>
    <label className="checkbox"><input type="checkbox" required/> Confirm money was returned to the member</label></ActionForm></Panel>}</>
}
export function Renewals({gym,data,role,memberId,demo,reload}:Context) {
  const {rpc}=useWorkspaceBackend()
  const onlyOwn=role==='member'
  const rows=data.renewal_requests.filter(row=>!onlyOwn||row.member_id===memberId)
  const pending=rows.some(row=>row.status==='pending')
  return <div className="dashboard-grid"><Panel title="Membership renewal requests">{rows.length?rows.map(row=><article key={row.id} className="nested">
    <h3>{data.members.find(m=>m.id===row.member_id)?.name??'Member'}</h3><p>{data.plans.find(p=>p.id===row.plan_id)?.name??'Membership'} · {row.status}</p>
    {!onlyOwn&&row.status==='pending'&&<ActionForm label="Record decision" submit={async v=>{await rpc('review_membership_renewal',{g:gym.id,r:row.id,approved:field(v,'decision')==='approve'});await reload()}}>
      <label>Decision<select name="decision" defaultValue="" required><option value="">Select decision</option><option value="approve">Approve and create membership</option><option value="decline">Decline request</option></select></label>
    </ActionForm>}</article>):<p>No renewal requests.</p>}</Panel>
    {onlyOwn&&!pending&&memberId&&<Panel title="Request a renewal"><ActionForm label="Request renewal" success={demo?'Simulated renewal request sent.':'Saved successfully.'} submit={async v=>{await rpc('request_membership_renewal',{g:gym.id,p:field(v,'plan')});await reload()}}>
      <label>Plan<select name="plan" required defaultValue=""><option value="">Select plan</option>{data.plans.filter(p=>p.active&&(p.public_visible||data.memberships.some(t=>t.member_id===memberId&&t.plan_id===p.id))).map(p=><option value={p.id} key={p.id}>{p.name} · {money(p.price)}</option>)}</select></label><p>Reception confirms the renewal. Payment is handled separately.</p>
    </ActionForm></Panel>}</div>
}
export function Attendance({ data,gym,role,demo,reload,memberId,view }: Context & {view:string}) {
  const {rpc}=useWorkspaceBackend()
  const {pathname}=useLocation()
  const [renewalNeeded,setRenewalNeeded]=useState(false)
  const [result,setResult] = useState('')
  const [stats,setStats] = useState<Stats | null>(null)
  const [error,setError] = useState('')
  const [branch,setBranch] = useState('')
  const [filter,setFilter] = useState('')
  const [branchFilter,setBranchFilter]=useState('')
  const [deskMode,setDeskMode]=useState(false)
  const [scan,setScan] = useState(false)
  const [correction,setCorrection] = useState('')
  const [code,setCode] = useState(new URLSearchParams(location.search).get('token') ?? '')
  const scannerId = useId().replace(/[^a-z0-9_-]/gi,'')
  const selectedBranch = branch || data.branches[0]?.id || ''
  const today = localDay(gym.timezone)
  const visits = data.attendance.filter(a => role !== 'member' || a.member_id === memberId).sort((a,b) => b.attendance_date.localeCompare(a.attendance_date))
  useEffect(() => {
    if (!memberId || (view !== 'progress' && view !== 'scan')) return
    let live = true
    rpc<Stats[]>('member_streak',{g:gym.id,m:memberId}).then(r => { if(live) setStats(r[0]) }, e => { if(live) setError(message(e)) })
    return () => { live=false }
  },[rpc,memberId,gym.id,view,visits.length])
  useEffect(() => {
    if (!scan) return
    let live = true
    let dispose: (() => Promise<void>) | undefined
    import('html5-qrcode').then(async ({Html5Qrcode}) => {
      if (!live) return
      const camera = new Html5Qrcode(scannerId)
      const started = camera.start({ facingMode: 'environment' }, {fps:8, qrbox:180}, text => {
        if (live) { setCode(text);setScan(false) }
      }, () => {})
      dispose = async () => { await started.catch(() => undefined); if (camera.isScanning) await camera.stop(); camera.clear() }
      await started
    }).catch(e => { if(live) { setError('Camera unavailable. Enter the QR code or ask reception to verify your check-in. ' + message(e));setScan(false) } })
    return () => { live=false;void dispose?.().catch(() => undefined) }
  },[scan,scannerId])
  async function check(v: FormData) {
    const input = field(v,'token')
    let token = input
    if (input.startsWith('http')) token = new URL(input).searchParams.get('token') ?? ''
    const memberCard=view==='attendance' && deskMode
    if(memberCard) token=input.startsWith('gym-member:')?input.slice('gym-member:'.length):''
    if ((view === 'scan'||memberCard) && !/^[a-f\d]{8}(-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(token)) throw new Error(memberCard?'Scan a valid member ID card.':'Enter a valid gym check-in code.')
    const overrideReason=field(v,'override_reason')
    const response = memberCard
      ? await rpc<Stats>('check_in_member_card',{g:gym.id,b:selectedBranch||null,card_token:token})
      : overrideReason ? await rpc<Stats>('override_membership_attendance',{g:gym.id,m:field(v,'member'),b:selectedBranch||null,reason:overrideReason})
      : await rpc<Stats>('check_in',{g:gym.id,m:field(v,'member') || null,b:selectedBranch || null,token:token || null})
    await showCheckIn(response)
  }
  async function showCheckIn(response:Stats) {
    setRenewalNeeded(Boolean(response.error&&/membership has expired/i.test(response.error)))
    if (response.error) throw new Error(response.error)
    const msg = response.recorded
      ? `Attendance recorded! ${response.streak_increase===1?'Your streak just increased by +1. ':''}Current streak: ${response.current_streak}. Discipline today. Transform tomorrow.`
      : 'This member already checked in today.'
    setResult(msg)
    pushToast(msg, response.recorded ? 'success' : 'info')
    setStats(response)
    await reload()
  }
  if (view === 'qr') return <div className="dashboard-grid"><Panel title="Reception QR display"><label>Branch<select value={selectedBranch} onChange={e => setBranch(e.target.value)}>{data.branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select></label>
    {selectedBranch && <QRDisplay key={selectedBranch} gym={gym.id} branch={selectedBranch} demo={demo}/>}</Panel>
    <Panel title="How to check in"><ol><li>Open Transformation Fitness & Gym on your phone.</li><li>Choose Scan in the member workspace.</li><li>Scan this code and confirm your visit.</li></ol></Panel></div>
  if (view === 'scan') return <Panel title="Scan the reception QR">
    {renewalNeeded&&role==='member'&&<Link className="button secondary" to={pathname.startsWith('/demo/')?'/demo/member/renewals?gym='+gym.slug:demo?'/member/dashboard/renewals?demo=1':'/member/renewals'}>Request Renewal</Link>}
    {demo && <ActionForm label="Simulate QR Check-in" success="" submit={async()=>{
      const response=await fetch('/api/demo/simulate-qr',{method:'POST'})
      const data=await response.json()
      if(!response.ok) throw new Error(data.message)
      await showCheckIn(data)
    }}><p>Generate a short-lived reception QR in your demo gym and submit it through the attendance validator.</p></ActionForm>}
    <>
      <button className="button secondary" onClick={() => setScan(!scan)}><QrCode size={18}/>{scan ? 'Close camera' : 'Open camera'}</button>
      {scan && <div className="scanner" id={scannerId}/>}
      {error && <p className="notice error" role="alert">{error}</p>}
      <ActionForm label="Confirm check-in" success="" submit={check}><label>QR link or check-in code<input name="token" value={code} onChange={e => setCode(e.target.value)} required/></label></ActionForm>
      {result && <p className="notice success" role="status">{result}</p>}
    </></Panel>
  if (view === 'progress') {
    const current = stats?.current_streak ?? 0
    const longest = stats?.longest_streak ?? 0
    const total = stats?.total ?? visits.length
    const next = milestones.find(([days]) => days > current)
    const currentMember = data.members.find(m => m.id === memberId)
    const calendar = Array.from({length:28},(_,i) => shiftDay(today,i-27))
    return <><div className="metric-grid">{([['Current streak',current,Flame],['Longest streak',longest,Trophy],['Total attendance',total,CalendarDays]] as const).map(([label,value,Icon],index) => <article key={label} className="panel metric"><Icon size={24} className={!index && current>0?'streak-flame':undefined}/><p>{label}</p><strong>{value}</strong></article>)}</div>
      {error && <p className="notice error">{error}</p>}
      <div className="dashboard-grid"><Panel title="Attendance calendar"><p>{visits.some(v => v.attendance_date === today) ? 'Checked in today' : 'No check-in today'} · Last 28 days</p>
        <div className="calendar">{calendar.map(date => {const hit=visits.some(v=>v.attendance_date===date);return <span className={hit?'hit':''} key={date} title={date + (hit?' · Checked in':' · No check-in')} aria-label={date + (hit?' checked in':' no check-in')}>{date.slice(8)}</span>})}</div>
        {currentMember && <p>Rest days: {weekdays.filter((_,i) => !currentMember.schedule.includes(i) || gym.rest_days?.includes(i)).join(', ') || 'None scheduled'}</p>}
        {data.gym_holidays.filter(h => h.ends && h.ends>=today).map(h=><p className="listing" key={h.id}>{h.reason}<small>{h.starts} – {h.ends}</small></p>)}
      </Panel><Panel title="Next achievement">{next ? <><p>{next[1]} · {current} of {next[0]} days</p><progress aria-label="Achievement progress" value={current} max={next[0]}/></> : <p>All default milestones reached.</p>}</Panel></div>
      <Panel title="Achievements"><AchievementGrid unlocked={data.member_achievements.filter(a => a.member_id === memberId).map(a => a.milestone ?? 0)}/></Panel></>
  }
  const filtered = visits.filter(v => (!filter || v.attendance_date === filter) && (!branchFilter || v.branch_id===branchFilter))
  return <>{['owner','manager','reception'].includes(role) && <Panel title="Reception check-in">
    <label className="checkbox"><input type="checkbox" checked={deskMode} onChange={e=>{setDeskMode(e.target.checked);setScan(false);setCode('');setError('');setResult('')}}/> Check in using a member ID QR</label>
    {deskMode && <><button className="button secondary" onClick={()=>setScan(!scan)}><QrCode size={18}/>{scan?'Close camera':'Open camera'}</button>{scan && <div className="scanner" id={scannerId}/>}
      {error && <p className="notice error" role="alert">{error}</p>}</>}
    <ActionForm key={String(deskMode)} label="Record check-in" submit={check} success="">
    {deskMode?<label>Member ID QR code<input name="token" value={code} onChange={e=>setCode(e.target.value)} required/></label>:<>
      <label>Member<select name="member" required><MemberOptions members={data.members.filter(m => m.status === 'active')}/></select></label>
      <label>Expiry override reason (only when authorizing an expired membership)<input name="override_reason" minLength={4} maxLength={300}/></label>
    </>}
    <label>Branch<select value={selectedBranch} onChange={e => setBranch(e.target.value)}>{data.branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select></label>
    </ActionForm>{result && <p className="notice success" role="status">{result}</p>}</Panel>}
    <Panel title="Attendance history"><div className="club-edit-fields"><label>Filter by date<input type="date" value={filter} onChange={e => setFilter(e.target.value)}/></label>
      {role!=='member' && <label>Branch<select value={branchFilter} onChange={e=>setBranchFilter(e.target.value)}><option value="">All branches</option>{data.branches.map(branch=><option value={branch.id} key={branch.id}>{branch.name}</option>)}</select></label>}</div>
      {filtered.length ? <Table headers={['Date','Member','Source', ...(role === 'owner' ? ['Correction'] : [])]}>{filtered.map(a => <tr key={a.id}><td>{a.attendance_date}</td><td>{data.members.find(m => m.id === a.member_id)?.name ?? 'Member'}</td><td>{a.source.toUpperCase()}</td>{role === 'owner' && <td><button className="button secondary" onClick={() => setCorrection(a.id)}>Correct</button></td>}</tr>)}</Table> : <p>No check-ins found.</p>}
      {correction && <ActionForm key={correction} label="Remove incorrect check-in" submit={async v => {
        await rpc('correct_attendance',{g:gym.id,visit:correction,reason:field(v,'reason')})
        await reload();setCorrection('')
      }}><p>This correction removes the selected check-in and recalculates the member’s streak and achievements.</p><label>Reason<input name="reason" required minLength={4} maxLength={300}/></label><button type="button" className="button secondary" onClick={() => setCorrection('')}>Cancel</button></ActionForm>}
    </Panel></>
}
export function MemberCard({gym}: {gym:string}) {
  const {rpc}=useWorkspaceBackend()
  const [opened,setOpened]=useState(false)
  const [image,setImage]=useState('')
  const [error,setError]=useState('')
  useEffect(()=>{
    if(!opened) return
    let live=true
    let timer: ReturnType<typeof setTimeout>
    async function refresh() {
      try{
        const card=await rpc<{token:string;expires_at:string}>('issue_member_card',{g:gym})
        const encoded=await QRCode.toDataURL('gym-member:'+card.token,{margin:2,width:192})
        if(live){setImage(encoded);setError('');timer=setTimeout(refresh,Math.max(1000,Date.parse(card.expires_at)-Date.now()-8000))}
      }catch(error){if(live){setError(message(error));setImage('')}}
    }
    void refresh()
    return ()=>{live=false;clearTimeout(timer)}
  },[opened,gym,rpc])
  return <div className="back-button"><button className="button secondary" onClick={()=>{setOpened(!opened);setImage('');setError('')}}><QrCode size={18}/>{opened?'Hide member ID QR':'Show member ID QR'}</button>
    {opened && (error?<p className="notice error" role="alert">{error}</p>:image?<div className="qr-card"><img src={image} width={192} height={192} alt="Member ID QR for reception"/><small>Show this code at reception.</small></div>:<p role="status">Generating member ID…</p>)}</div>
}
function QRDisplay({ gym,branch,demo }: {gym:string;branch:string;demo:boolean}) {
  const {rpc}=useWorkspaceBackend()
  const [image,setImage] = useState('')
  const [code,setCode] = useState('')
  const [error,setError] = useState('')
  useEffect(() => {
    let live = true
    let timer: ReturnType<typeof setTimeout>
    async function refresh() {
      try {
        const token = await rpc<string>('issue_qr',{g:gym,b:branch})
        const url = new URL(demo ? '/demo/member/scan' : '/member/scan',location.origin)
        if (demo) url.searchParams.set('gym',gym)
        url.searchParams.set('token',token)
        const qr = await QRCode.toDataURL(url.href,{ margin:2,width:256 })
        if (live) { setImage(qr);setCode(token);setError('');timer=setTimeout(refresh,41000) }
      } catch (e) {
        if (live) { setImage('');setCode('');setError(message(e));timer=setTimeout(refresh,15000) }
      }
    }
    void refresh()
    return () => { live=false;clearTimeout(timer) }
  },[gym,branch,demo,rpc])
  return error ? <p className="notice error" role="alert">{error}</p> : image ? <div className="qr-card"><img alt={demo ? 'Example reception QR code' : 'Scan to check in'} src={image} width={256} height={256}/><small>{demo ? 'Example QR · Fictional gym' : 'This code refreshes automatically'}</small><code>{code}</code></div> : <p role="status">Generating QR code…</p>
}
