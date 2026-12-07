import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, ClipboardCheck, Dumbbell, LayoutDashboard, RotateCcw, Shield, Sparkles, UserRound } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { ClubMark } from './Club'
import { pushToast, SkeletonGrid } from './Public'
import { Workspace } from './Workspace'
import { WorkspaceBackend } from './WorkspaceBackend'
import { message, roles, type Role } from './model'
import { demoClient, demoRequest, exitDemo, getDemoSession, launchDemo, usingBrowserDemo, type DemoSession } from './demoBackend'

const cardRoles=[
  ['owner',LayoutDashboard,'Full Gym Control','Review real sample metrics, manage memberships, staff, branches, analytics, and publish demo content.',['150 members & ₹1,25,000 revenue','Staff, branches & financial reports','Rewards, offers & website CMS']],
  ['manager',LayoutDashboard,'Gym Operations','Oversee daily attendance, follow up on enquiries, and manage member renewals.',['Admissions and members','Branch attendance and QR check-in','Payments and expiry reminders']],
  ['reception',ClipboardCheck,'Front Desk','Register visitors, scan QR codes, record simulated fees, and issue printable receipts.',['Member admission, renewals & upgrades','QR + manual check-in & cash/UPI','Walk-in visitors & trial enquiries']],
  ['member',UserRound,'Member Experience','Check in, view your streak and digital membership card, and explore training and rewards.',['24 days left, 7-day streak & 25 visits','Simulate QR Check-in & attendance grid','Workout, diet, trainer & leaderboard']],
  ['trainer',Dumbbell,'Coaching & Plans','Coach 12 assigned members, manage your daily timetable, build workout plans, and review feedback.',['12 assigned members & timetable','Workout builder & exercise library','Diet plans, sessions & member feedback']],
  ['super-admin',Shield,'SaaS Platform','Manage fictional gym accounts, subscription tiers, feature flags, platform analytics, and support tickets.',['Fictional gyms & branch statistics','MRR, subscriptions & feature toggles','Support tickets & platform analytics']],
] as const
const dashboard=(role:Role)=>'/'+role+'/dashboard?demo=1'
export function DemoLogin() {
  const navigate=useNavigate()
  const reduced=useReducedMotion()
  const [pending,setPending]=useState<Role|null>(null)
  const [error,setError]=useState('')
  return <main className="demo-login"><div className="club-wrap"><header className="demo-login-header"><ClubMark/><Link className="button secondary" to="/login">Member and staff login</Link></header>
    <div className="demo-intro"><span className="eyebrow"><Sparkles size={15}/> Isolated Interactive Sandbox</span><h1>Explore the gym demo.</h1><p>Choose a role to launch an authorized, isolated sample workspace with realistic fictional data. Changes reset cleanly and never touch production records.</p></div>
    {error && <p role="alert" className="notice error">{error}</p>}
    <div className="demo-role-grid">{cardRoles.map(([role,Icon,tag,description,highlights],index)=><motion.article className="panel demo-role-card" key={role}
      initial={reduced?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.28,delay:reduced?0:index*.05}}>
      <div className="demo-card-top"><span className="demo-role-icon"><Icon size={25}/></span><span className="demo-role-tag">{tag}</span></div>
      <h2>{roles[role]}</h2><p>{description}</p>
      <ul className="demo-role-highlights">{highlights.map(item=><li key={item}><Check size={14} aria-hidden="true"/><span>{item}</span></li>)}</ul>
      <button className="button primary demo-launch-btn" aria-label={'Launch '+roles[role]+' demo'} disabled={pending!==null} onClick={async()=>{
        setPending(role);setError('')
        try{await launchDemo({role});pushToast(`Launched ${roles[role]} demo workspace.`,'info');navigate(dashboard(role))}
        catch(error){const msg=message(error);setError(msg);pushToast(msg,'error')}
        finally{setPending(null)}
      }}>{pending===role?'Launching…':'Launch Demo'} <ArrowUpRight size={16}/></button>
    </motion.article>)}</div>
  </div></main>
}
export function DemoWorkspace({role:requested}: {role?:Role}) {
  const params=useParams()
  const location=useLocation()
  const navigate=useNavigate()
  const legacy=location.pathname.startsWith('/demo/')
  const role=requested??params.role
  const desiredGym=new URLSearchParams(location.search).get('gym')
  const [workspace,setWorkspace]=useState<DemoSession|null>(null)
  const [error,setError]=useState('')
  const [pending,setPending]=useState(false)
  const [browser,setBrowser]=useState(usingBrowserDemo)
  const [revision,setRevision]=useState(0)
  const [notice,setNotice]=useState('')
  const [open,setOpen]=useState(false)
  const valid=Boolean(role&&Object.hasOwn(roles,role))
  const roleName=role as Role
  useEffect(()=>{
    if(!valid) return
    const controller=new AbortController()
    async function authorize() {
      try {
        let session=await getDemoSession(controller.signal)
        const matchesGym=!desiredGym||[session?.gym.key,session?.gym.id].includes(desiredGym)
        if(session===undefined || (legacy && (!session||session.role!==roleName||!matchesGym))) {
          session=await launchDemo({role:roleName,gym:desiredGym??session?.gym.key},controller.signal,session===undefined)
        }
        if(controller.signal.aborted) return
        if(!session){navigate('/demo',{replace:true});return}
        if(session.role!==roleName){navigate(dashboard(session.role),{replace:true});return}
        setBrowser(usingBrowserDemo())
        setWorkspace(session)
        setError('')
      } catch(error) {
        if(!controller.signal.aborted) setError(message(error))
      }
    }
    void authorize()
    return ()=>controller.abort()
  },[valid,legacy,roleName,desiredGym,navigate])
  useEffect(()=>{
    if(!workspace || browser) return
    let lastTouch=0
    const touch=()=>{
      if(Date.now()-lastTouch<60000) return
      lastTouch=Date.now()
      void demoRequest('touch',{}).catch(()=>undefined)
    }
    window.addEventListener('pointerdown',touch)
    window.addEventListener('keydown',touch)
    const check=window.setInterval(()=>{
      void demoRequest<DemoSession>('session').catch(error=>{
        setError(error.status===401 ? 'Your hosted demo session expired. You can continue in the browser demo.' : message(error))
      })
    },60000)
    return ()=>{window.clearInterval(check);window.removeEventListener('pointerdown',touch);window.removeEventListener('keydown',touch)}
  },[workspace,browser])
  if(!valid) return <Navigate to="/demo" replace/>
  if(!workspace||workspace.role!==roleName) return <main className="club-wrap club-section">
    <h1>{error?'Demo unavailable':'Loading demo workspace…'}</h1>{error?<><p className="notice error" role="alert">{error}</p><Link className="button secondary" to="/demo">Return to Demo Login</Link></>:<SkeletonGrid/>}</main>
  async function control(action:'launch'|'reset'|'exit'|'browser',values:Record<string,unknown>={}) {
    setPending(true);setError('');setNotice('')
    try {
      if(action==='exit'){await exitDemo();pushToast('Exited demo session.','info');navigate('/login');return}
      const next=action==='reset' ? await demoRequest<DemoSession>('reset',values) : await launchDemo(values,undefined,action==='browser')
      setBrowser(usingBrowserDemo())
      setWorkspace(next);setRevision(version=>version+1)
      if(action!=='reset') {
        pushToast(`Switched to ${roles[next.role]} · ${next.gym.name}.`,'info')
        navigate(legacy?'/demo/'+next.role+'?gym='+next.gym.key:dashboard(next.role))
      } else {
        setNotice('Your demo data was reset.')
        pushToast('Demo workspace restored to original sample data.','success')
      }
    }catch(error){const msg=message(error);setError(msg);pushToast(msg,'error')}
    finally{setPending(false)}
  }
  const controls=<details className="demo-controls" open={open} onToggle={event=>setOpen(event.currentTarget.open)}><summary>Demo controls · {roles[workspace.role]}</summary>
    <div className="demo-controls-body">
      <div className="demo-role-status"><span>{browser?'Browser Demo · Saved on this device':'Hosted Demo'}</span><strong>{roles[workspace.role]}</strong></div>
      <label>Switch Role<select aria-label="Demo role" disabled={pending} value={workspace.role} onChange={e=>void control('launch',{role:e.target.value,gym:workspace.gym.key})}>{cardRoles.map(([key])=><option value={key} key={key}>{roles[key]}</option>)}</select></label>
      <div className="actions"><button className="button secondary" disabled={pending} onClick={()=>void control('reset')}><RotateCcw size={14}/> Reset My Demo Data</button>
      {!browser && <button className="button secondary" disabled={pending} onClick={()=>void control('browser',{role:workspace.role,gym:workspace.gym.key})}>Use Browser Demo</button>}
      <Link className="button secondary" to="/demo">Return to Demo Login</Link>
      <button className="button secondary" disabled={pending} onClick={()=>void control('exit')}>Exit Demo</button></div>
      {pending && <p role="status">Updating demo…</p>}{notice&&<p className="notice success" role="status">{notice}</p>}{error&&<p className="notice error" role="alert">{error}</p>}
    </div>
  </details>
  return <WorkspaceBackend.Provider value={demoClient}><Workspace key={workspace.role+workspace.gym.id+revision} role={workspace.role} gym={workspace.gym} demo demoMember={workspace.memberId} demoControls={controls}/></WorkspaceBackend.Provider>
}
