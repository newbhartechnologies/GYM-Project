import { useRef, useState } from 'react'
import { CalendarDays, MessageCircle, Receipt, X } from 'lucide-react'
import { ActionForm, Panel, pushToast } from './Public'
import { Renewals } from './Operations'
import { balance, downloadReport, field, initials, localDay, money, paise, shiftDay, type Member, type Term } from './model'
import { useWorkspaceBackend } from './WorkspaceBackend'
import { Table, type Context } from './Workspace'
import './renewals.css'
import { demoRequest } from './demoBackend'

type Validity='Active'|'Expiring Soon'|'Expires Today'|'Expired'|'Suspended'|'Scheduled'|'No membership'|'Archived'
const dayDiff=(from:string,to:string)=>Math.round((Date.parse(to)-Date.parse(from))/86400000)
function status(member:Member,term:Term|undefined,today:string):Validity {
  if(member.status==='suspended') return 'Suspended'
  if(member.status==='archived') return 'Archived'
  if(!term) return 'No membership'
  if(term.starts>today) return 'Scheduled'
  if(term.ends<today) return 'Expired'
  if(term.ends===today) return 'Expires Today'
  if(dayDiff(today,term.ends)<=7) return 'Expiring Soon'
  return 'Active'
}
export function currentTerm(terms:Term[],today:string) {
  const sorted=[...terms].sort((a,b)=>b.ends.localeCompare(a.ends))
  return sorted.find(t=>t.starts<=today && t.ends>=today)??sorted.find(t=>t.starts<=today)??sorted.at(-1)
}
const style=(value:Validity)=> value==='Active'?'live':value==='Expired'||value==='Suspended'?'late':'upcoming'
const defaultMessage='Hello [Member Name],\n\nYour membership at [Gym Name] will expire on [Expiry Date].\n\nPlease renew your membership to continue your fitness journey without interruption.\n\nMembership Plan: [Plan Name]\nRenewal Amount: ₹[Amount]\n\nThank you,\n[Gym Name]'
function whatsapp(member:Member,plan:string,amount:number,expiry:string,context:Context) {
  const raw=member.phone.replace(/[^\d]/g,'')
  const number=raw.length===10&&context.gym.timezone==='Asia/Kolkata'?'91'+raw:raw
  if(context.demo||!/^[1-9]\d{7,14}$/.test(number)) return undefined
  const replacements:Record<string,string>={'Member Name':member.name,'Gym Name':context.gym.name,'Expiry Date':expiry,'Plan Name':plan,Amount:money(amount).replace(/^₹\s*/,'')}
  const text=(context.gym.renewal_whatsapp_template||defaultMessage).replace(/\[([^\]]+)\]/g,(match,key:string)=>replacements[key]??match)
  return 'https://wa.me/'+number+'?text='+encodeURIComponent(text)
}
export function RenewalCenter(props:Context) {
  const {data,gym,role}=props
  const today=localDay(gym.timezone)
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState('')
  const [from,setFrom]=useState(today.slice(0,7)+'-01')
  const [through,setThrough]=useState(today)
  const [chosen,setChosen]=useState('')
  const [receipt,setReceipt]=useState('')
  const list=data.members.map(member=>{
    const periods=data.memberships.filter(t=>t.member_id===member.id)
    const term=currentTerm(periods,today)
    const latest=[...periods].sort((a,b)=>b.ends.localeCompare(a.ends))[0]
    const plan=data.plans.find(p=>p.id===term?.plan_id)
    const due=periods.reduce((sum,t)=>sum+balance(t,data.payments,data.payment_refunds),0)
    const billed=periods.reduce((sum,item)=>sum+item.amount,0)
    return {member,term,latest,plan,due,paymentStatus:billed===0?'No fees':due===0?'Paid':due<billed?'Partially paid':'Unpaid',validity:status(member,term,today),days:term?dayDiff(today,term.ends):null}
  })
  const terms=new Map(data.memberships.map(term=>[term.id,term]))
  const plans=new Map(data.plans.map(plan=>[plan.id,plan.name]))
  const memberNames=new Map(data.members.map(member=>[member.id,member.name]))
  const history=data.membership_renewal_transactions.filter(row=>{
    const date=localDay(gym.timezone,new Date(row.renewed_at))
    return date>=from&&date<=through&&(!query||memberNames.get(row.member_id)?.toLowerCase().includes(query.toLowerCase().trim()))
  }).sort((a,b)=>b.renewed_at.localeCompare(a.renewed_at))
  const ended=data.memberships.filter(term=>term.ends>=from&&term.ends<=through&&term.ends<today)
  const renewalsByPrevious=new Set(data.membership_renewal_transactions.map(row=>row.previous_term))
  const renewedTermIds=new Set(data.membership_renewal_transactions.map(row=>row.renewed_term))
  const during=(timestamp:string)=>{const date=localDay(gym.timezone,new Date(timestamp));return date>=from&&date<=through}
  const collected=data.payments.filter(row=>renewedTermIds.has(row.membership_id)&&during(row.created_at)).reduce((sum,row)=>sum+row.amount,0)
    -data.payment_refunds.filter(row=>renewedTermIds.has(row.membership_id)&&during(row.created_at)).reduce((sum,row)=>sum+row.amount,0)
  const continued=ended.filter(term=>renewalsByPrevious.has(term.id)).length
  const planCounts=[...new Map(data.memberships.filter(term=>term.starts<=today&&term.ends>=today).map(term=>[term.plan_id,0]))]
    .map(([id])=>[id,data.memberships.filter(term=>term.plan_id===id&&term.starts<=today&&term.ends>=today).length] as const)
  const selected=list.find(row=>row.member.id===chosen)
  const receiptRow=data.membership_renewal_transactions.find(row=>row.id===receipt)
  if(role==='member') return <><Renewals {...props}/><Panel title="Membership history">
    {data.memberships.filter(t=>t.member_id===props.memberId).sort((a,b)=>b.starts.localeCompare(a.starts)).map(term=><p key={term.id} className="listing">
      <span>{plans.get(term.plan_id)}<small>{term.starts} – {term.ends}</small></span><b>{money(balance(term,data.payments,data.payment_refunds))} due</b>
    </p>)}</Panel></>
  const active=list.filter(row=>['Active','Expiring Soon','Expires Today'].includes(row.validity))
  const potential=active.filter(row=>row.days!==null&&row.days<=30&&row.latest?.id===row.term?.id)
  const metrics=[
    ['Active members',active.length],['Expiring today',active.filter(r=>r.days===0).length],
    ['Expiring within 7 days',active.filter(r=>r.days!==null&&r.days>=1&&r.days<=7).length],
    ['Expiring within 30 days',active.filter(r=>r.days!==null&&r.days>=1&&r.days<=30).length],
    ['Expired memberships',list.filter(r=>r.validity==='Expired').length],
    ['Renewals this month',data.membership_renewal_transactions.filter(r=>localDay(gym.timezone,new Date(r.renewed_at)).startsWith(today.slice(0,7))).length],
    ['Outstanding membership fees',money(list.reduce((sum,r)=>sum+r.due,0))],
    ['Potential 30-day renewal fees',money(potential.reduce((sum,r)=>sum+(r.plan?.price??0),0))],
  ]
  const rows=list.filter(r=>(!filter||r.validity===filter)&&[r.member.name,r.member.phone,r.member.id].some(value=>value.toLowerCase().includes(query.toLowerCase().trim())))
  return <>
    <div className="metric-grid">{metrics.map(([label,value])=><article className="panel metric" key={label}><CalendarDays size={19}/><p>{label}</p><strong>{value}</strong></article>)}</div>
    <Panel title="Membership validity"><div className="club-edit-fields"><label>Search members<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, phone or member ID"/></label>
      <label>Membership status<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All statuses</option>{['Active','Expiring Soon','Expires Today','Expired','Suspended','Scheduled','No membership','Archived'].map(item=><option key={item}>{item}</option>)}</select></label></div>
      {rows.length?<Table headers={['Member','Plan and expiry','Validity','Balance','Actions']}>{rows.map(row=>{
        const link=row.term?whatsapp(row.member,row.plan?.name??'Membership',row.plan?.price??0,row.term.ends,props):undefined
        return <tr key={row.member.id}><td><div className="member-cell"><span className="avatar">{initials(row.member.name)}</span><span>{row.member.name}<small>{row.member.phone||row.member.id}</small></span></div></td>
          <td>{row.plan?.name??'—'}<br/>{row.term?.ends??'—'}</td><td><span className={'renewal-badge '+style(row.validity)}>{row.validity}</span>{row.days!==null&&row.days>=0&&<small> · {row.days} days</small>}</td>
          <td>{money(row.due)}<br/><small>{row.paymentStatus}</small></td><td><div className="actions">
            {row.member.status==='active'&&<button className="button primary" onClick={()=>setChosen(row.member.id)}>Renew Membership</button>}
            {props.demo&&row.term&&<ActionForm label="Simulate WhatsApp reminder" success="" submit={async()=>{
              const result=await demoRequest<{recorded:boolean}>('simulate-reminder',{term:row.term!.id})
              pushToast(result.recorded?'Demo reminder recorded in the member inbox.':'This reminder was already recorded today.','info')
              await props.reload()
            }}><></></ActionForm>}
            {link&&<a className="button secondary" href={link} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Send WhatsApp Reminder</a>}
          </div></td></tr>
      })}</Table>:<p>No member records match these filters.</p>}</Panel>
    <Panel title="Renewal transactions"><div className="club-edit-fields"><label>From<input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></label><label>Through<input type="date" value={through} onChange={e=>setThrough(e.target.value)}/></label></div>
      <p>Amount collected at renewal in this period {money(history.reduce((total,t)=>total+t.paid,0))}. Outstanding amounts below are the balances recorded at the time of renewal.</p>
      <p>Net payments collected against renewal terms in this period {money(collected)}.</p>
      <p>{ended.length?Math.round(continued/ended.length*100)+'% of ended periods in this range have a recorded renewal ('+continued+' of '+ended.length+').':'No ended membership periods in this date range.'}</p>
      <button className="button secondary" disabled={!history.length} onClick={()=>downloadReport('membership-renewals.csv',[
        ['Renewal date','Member','Previous plan','Previous start','Previous end','New plan','New start','New expiry','Paid (INR)','Outstanding at renewal (INR)','Method','Reference','Processed by'],
        ...history.map(row=>{const prior=terms.get(row.previous_term||''),next=terms.get(row.renewed_term);return [
          localDay(gym.timezone,new Date(row.renewed_at)),memberNames.get(row.member_id)??'',plans.get(prior?.plan_id||'')??'',prior?.starts??'',prior?.ends??'',
          plans.get(next?.plan_id||'')??'',next?.starts??'',next?.ends??'',row.paid/100,row.outstanding/100,row.method??'',row.transaction_reference??'',row.actor,
        ]})
      ])}>Export renewal CSV</button>
      {history.length?<Table headers={['Renewed','Member','Previous term','New term','Paid / due','Processed by','Receipt']}>{history.map(row=>{
        const prior=terms.get(row.previous_term||''),next=terms.get(row.renewed_term)
        return <tr key={row.id}><td>{localDay(gym.timezone,new Date(row.renewed_at))}</td><td>{memberNames.get(row.member_id)}</td><td>{plans.get(prior?.plan_id||'')}<br/>{prior&&prior.starts+' – '+prior.ends}</td><td>{plans.get(next?.plan_id||'')}<br/>{next&&next.starts+' – '+next.ends}</td>
          <td>{money(row.paid)} / {money(row.outstanding)}<br/><small>{row.method?.replace('_',' ')} {row.transaction_reference}</small></td><td><code>{row.actor}</code></td><td><button className="button secondary" onClick={()=>setReceipt(row.id)}><Receipt size={16}/> View</button></td></tr>
      })}</Table>:<p>No renewal transactions in this date range.</p>}</Panel>
    <Panel title="Current membership plan popularity">{planCounts.length?planCounts.sort((a,b)=>b[1]-a[1]).map(([id,count])=><p className="listing" key={id}>{plans.get(id)??'Membership plan'}<b>{count}</b></p>):<p>No current membership periods.</p>}</Panel>
    <Renewals {...props}/>
    {selected&&<RenewalDialog key={selected.member.id} context={props} member={selected.member} latest={selected.latest} planName={selected.plan?.name}
      current={selected.term} today={today} close={()=>setChosen('')} done={id=>{setChosen('');setReceipt(id)}}/>}
    {receiptRow&&<section className="panel receipt"><h2>Membership renewal receipt</h2><p>{gym.name} · {memberNames.get(receiptRow.member_id)}</p><p>Reference <code>{receiptRow.id}</code></p>
      <p>{plans.get(terms.get(receiptRow.renewed_term)?.plan_id||'')} · {terms.get(receiptRow.renewed_term)?.starts} – {terms.get(receiptRow.renewed_term)?.ends}</p>
      <p>{money(receiptRow.paid)} paid · {money(receiptRow.outstanding)} due at renewal</p>
      <p>{receiptRow.method?.replace('_',' ')} {receiptRow.transaction_reference}</p>
      {props.demo&&<p>Fictional demo receipt</p>}<div className="actions"><button className="button primary" onClick={()=>window.print()}>Print or save as PDF</button><button className="button secondary" onClick={()=>setReceipt('')}>Close</button></div></section>}
  </>
}
function RenewalDialog({context,member,current,latest,planName,today,close,done}:{
  context:Context;member:Member;current?:Term;latest?:Term;planName?:string;today:string;close:()=>void;done:(id:string)=>void
}) {
  const {rpc}=useWorkspaceBackend()
  const dialog=useRef<HTMLDialogElement>(null)
  const plans=context.data.plans.filter(p=>p.active)
  const [planId,setPlan]=useState(plans.find(p=>p.id===current?.plan_id)?.id??plans[0]?.id??'')
  const minimum=latest&&latest.ends>=today?shiftDay(latest.ends,1):today
  const [start,setStart]=useState(minimum)
  const [discount,setDiscount]=useState('0')
  const [paid,setPaid]=useState('0')
  const [method,setMethod]=useState('cash')
  const [request]=useState(()=>crypto.randomUUID())
  const plan=plans.find(p=>p.id===planId)
  const net=Math.max(0,(plan?.price??0)-Math.round(Number(discount)*100))
  return <dialog ref={node=>{dialog.current=node;if(node&&!node.open)node.showModal()}} onClose={close} className="club-lightbox renewal-dialog">
    <div className="listing"><h2>Renew membership</h2><button type="button" className="icon-button" aria-label="Close renewal" onClick={()=>dialog.current?.close()}><X size={20}/></button></div>
    <p>{member.name} · {planName||'No current membership'} · {current?.ends??'No expiry date'}</p>
    <ActionForm label="Confirm renewal" success="" submit={async v=>{
      const amount=paise(paid)
      const id=await rpc<string>('process_membership_renewal',{
        g:context.gym.id,m:member.id,p:planId,requested_start:start,discount_paise:paise(discount),paid_paise:amount,
        payment_method:amount?method:null,payment_reference:field(v,'reference')||null,renewal_notes:field(v,'notes'),request,
      })
      await context.reload();done(id)
    }}>
      <label>New membership plan<select value={planId} onChange={e=>setPlan(e.target.value)} required><option value="">Select a plan</option>{plans.map(p=><option key={p.id} value={p.id}>{p.name} · {p.days} days · {money(p.price)}</option>)}</select></label>
      <div className="club-edit-fields"><label>New starts<input type="date" min={minimum} value={start} onChange={e=>setStart(e.target.value)} required/></label><label>Calculated expiry<input readOnly value={start&&plan?shiftDay(start,plan.days-1):''}/></label>
      <label>Discount (₹)<input type="number" min={0} max={(plan?.price??0)/100} step=".01" value={discount} onChange={e=>setDiscount(e.target.value)} required/></label>
      <label>Paid now (₹)<input type="number" min={0} max={net/100} step=".01" value={paid} onChange={e=>setPaid(e.target.value)} required/></label></div>
      {Number(paid)>0&&<><label>Payment method<select value={method} onChange={e=>setMethod(e.target.value)}><option value="cash">Cash</option><option value="upi">UPI</option><option value="card">Card</option><option value="bank_transfer">Bank transfer</option></select></label>
      {method!=='cash'&&<label>Transaction reference<input name="reference" required maxLength={100}/></label>}</>}
      <label>Renewal notes<textarea name="notes" maxLength={600}/></label>
      <p>Membership fees {money(net)} · Outstanding {money(Math.max(0,net-Math.round(Number(paid)*100)))}</p>
    </ActionForm>
  </dialog>
}
