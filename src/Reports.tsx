import { lazy, Suspense, useState } from 'react'
import { Panel } from './Public'
import { downloadReport, localDay, money } from './model'
import type { Context } from './Workspace'
const ComparisonBarChart = lazy(() => import('./AttendanceChart').then(module => ({ default: module.ComparisonBarChart })))

export function Reports({gym,data,demo,view}: Context & {view:'reports'|'audit'}) {
  const today=localDay(gym.timezone)
  const [start,setStart]=useState(today.slice(0,7)+'-01')
  const [end,setEnd]=useState(today)
  const [branch,setBranch]=useState('')
  const [auditQuery,setAuditQuery]=useState('')
  const inside=(day:string)=>day>=start&&day<=end
  const events=data.audit_logs.filter(row=>row.action.toLowerCase().includes(auditQuery.trim().toLowerCase())).sort((a,b)=>b.created_at.localeCompare(a.created_at))
  if(view==='audit') return <Panel title="Gym audit history"><label>Filter actions<input value={auditQuery} onChange={e=>setAuditQuery(e.target.value)}/></label>
    {events.length?events.map(row=><details key={row.id}><summary>{row.action} · {localDay(gym.timezone,new Date(row.created_at))}</summary><p>Actor <code>{row.actor}</code> · Record <code>{row.subject}</code></p>{row.prior!=null && <p>Before <code>{JSON.stringify(row.prior)}</code></p>}{row.updated!=null&&<p>After <code>{JSON.stringify(row.updated)}</code></p>}</details>):<p>{demo?'No audit events match this filter.':'No audit events match this filter.'}</p>}</Panel>
  const attendance=data.attendance.filter(row=>inside(row.attendance_date)&&(!branch||row.branch_id===branch))
  const transactions=data.payments.filter(row=>inside(localDay(gym.timezone,new Date(row.created_at))))
  const refunds=data.payment_refunds.filter(row=>inside(localDay(gym.timezone,new Date(row.created_at))))
  const expenses=data.expenses.filter(row=>row.created_at&&inside(localDay(gym.timezone,new Date(row.created_at))))
  const revenue=transactions.reduce((sum,row)=>sum+row.amount,0)
  const refunded=refunds.reduce((sum,row)=>sum+row.amount,0)
  const outgoings=expenses.reduce((sum,row)=>sum+(row.amount??0),0)
  const netProfit=revenue-refunded-outgoings
  const cashTotal=transactions.filter(p=>p.method==='cash').reduce((sum,p)=>sum+p.amount,0)
  const upiTotal=transactions.filter(p=>p.method==='upi').reduce((sum,p)=>sum+p.amount,0)
  const invalid=!start||!end||start>end
  return <><Panel title="Reporting period"><div className="club-edit-fields"><label>From<input type="date" value={start} max={end} onChange={e=>setStart(e.target.value)}/></label><label>Through<input type="date" value={end} min={start} onChange={e=>setEnd(e.target.value)}/></label></div>
    {invalid && <p role="alert" className="notice error">Enter a valid date range.</p>}</Panel>
    {!invalid && <><div className="dashboard-grid receipt"><Panel title="Gym-wide financial summary"><p>{gym.name} · {start} – {end}</p><p className="listing">Collected payments <b>{money(revenue)}</b></p><p className="listing">Recorded refunds <b>{money(refunded)}</b></p><p className="listing">Expenses <b>{money(outgoings)}</b></p><p className="listing">Net operating income (profit) <b>{money(netProfit)}</b></p>
      <p className="listing">Cash collections <b>{money(cashTotal)}</b></p><p className="listing">UPI collections <b>{money(upiTotal)}</b></p>
      <div className="actions back-button"><button className="button secondary" onClick={()=>downloadReport('financial-report.csv',[
        ['Date','Type','Reference','Amount (INR)'],
        ...transactions.map(p=>[localDay(gym.timezone,new Date(p.created_at)),'Payment',p.id,p.amount/100]),
        ...refunds.map(r=>[localDay(gym.timezone,new Date(r.created_at)),'Refund',r.payment_id,-r.amount/100]),
        ...expenses.map(e=>[localDay(gym.timezone,new Date(e.created_at!)),'Expense',e.description??'',(e.amount??0)/100]),
      ])}>Export finance CSV</button><button className="button secondary" onClick={()=>window.print()}>Print report</button></div></Panel>
      <Panel title="Verified attendance"><label>Branch<select value={branch} onChange={e=>setBranch(e.target.value)}><option value="">All branches</option>{data.branches.map(b=><option value={b.id} key={b.id}>{b.name}</option>)}</select></label>
        <p className="listing">Verified check-ins <b>{attendance.length}</b></p>
        <p className="listing">QR check-ins <b>{attendance.filter(a=>a.source==='qr').length}</b></p>
        <p className="listing">Manual check-ins <b>{attendance.filter(a=>a.source==='manual').length}</b></p>
        <div className="actions back-button"><button className="button secondary" onClick={()=>downloadReport('attendance-report.csv',[
          ['Date','Member ID','Branch','Source'],...attendance.map(a=>[a.attendance_date,a.member_id,data.branches.find(b=>b.id===a.branch_id)?.name??'',a.source]),
        ])}>Export attendance CSV</button></div>
      </Panel></div>
      <Panel title="Revenue, expenses & profit analytics"><p>Financial comparison for the selected reporting period (INR)</p>
        <Suspense fallback={<div className="skeleton-panel"><div className="skeleton-line"/><div className="skeleton-line"/></div>}>
          <ComparisonBarChart unit="₹" items={[
            { label: 'Revenue', amount: Math.round(revenue / 100) },
            { label: 'Expenses', amount: Math.round(outgoings / 100) },
            { label: 'Net profit', amount: Math.round(Math.max(0, netProfit) / 100) },
          ]}/>
        </Suspense>
      </Panel></>}</>
}
