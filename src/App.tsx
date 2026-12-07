import { lazy, Suspense, useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { Eye, EyeOff } from 'lucide-react'
import { Link, Navigate, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ActionForm, Panel, ToastViewport } from './Public'
import { BeginnerGuide, ClubAbout, ClubCollection, ClubContact, ClubHome, ClubJoin, ClubMark, ClubOffers, ClubPage, ClubShell, ClubTerms, MembershipCards, PersonalTraining, collections } from './Club'
import { brand } from './brand'
import { db, demoGyms, field, message, paise, plans, roles, rpc, type Access, type Role } from './model'
const Workspace = lazy(() => import('./Workspace').then(module => ({ default: module.Workspace })))
const DemoLogin = lazy(() => import('./Demo').then(module => ({default:module.DemoLogin})))
const DemoWorkspace = lazy(() => import('./Demo').then(module => ({default:module.DemoWorkspace})))

const redirect = (path: string) => new URL(path, location.origin).href
function Auth({ mode, session }: { mode: 'login' | 'register' | 'forgot-password' | 'reset-password'; session: Session | null }) {
  const [query] = useSearchParams()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const next = query.get('next')
  const resume = next && (/^\/join\/[a-z0-9-]+(?:\?|$)/.test(next) || /^\/member\/scan(?:\?|$)/.test(next)) ? next : '/workspace'
  const invitation = resume.startsWith('/join/')
  const ownerSetup = query.get('setup') === 'owner'
  const headings = { login: 'Member and staff login', register: 'Create your Transformation Gym account', 'forgot-password': 'Reset your password', 'reset-password': 'Choose a new password' }
  if (mode === 'register' && !invitation && !ownerSetup) return <ClubPage title="Create a member account"><p>Use the activation link issued by reception after your membership application is approved.</p><Link className="button primary" to="/join">Apply for membership</Link></ClubPage>
  if (session && mode === 'login') return <Navigate to={resume} replace/>
  if (session && mode === 'register') return <Navigate to={resume === '/workspace' ? '/onboarding?plan=' + (query.get('plan') || 'Pro') : resume} replace/>
  return <main className="auth-shell"><header className="club-wrap demo-login-header"><ClubMark/><Link className="button secondary" to="/">Back to website</Link></header>
    <div className="auth-split">
      <aside className="auth-visual" aria-label="Club access overview">
        <img className="auth-visual-bg" src="/gym.webp" alt=""/>
        <div className="auth-visual-content">
          <span className="eyebrow">{brand.name} · Agarpara</span>
          <h2>Discipline <span>built daily.</span></h2>
          <p>Sign in to access QR attendance, workout and diet guidance, membership renewals, or front-desk and owner operations.</p>
          <div className="auth-roles-list">
            <span>Gym Owner</span>
            <span>Receptionist</span>
            <span>Trainer</span>
            <span>Member</span>
          </div>
        </div>
      </aside>
      <div className="auth-form-pane">
        <div className="auth"><Panel title={headings[mode]}>
          {!db && <p className="notice">Live sign-in requires Supabase configuration. You can explore the fictional workspaces now.</p>}
          <ActionForm key={mode} label={mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : mode === 'forgot-password' ? 'Send reset link' : 'Update password'}
            success={mode === 'register' ? 'Check your email to verify your account.' : 'If the account exists, check your inbox for a reset link.'}
            submit={async values => {
              if (!db) throw new Error('Supabase authentication is not configured.')
              const email = field(values,'email')
              const password = String(values.get('password') ?? '')
              if (mode === 'login') {
                const { error } = await db.auth.signInWithPassword({ email, password })
                if (error) throw error
                navigate(resume)
              } else if (mode === 'register') {
                const destination = resume === '/workspace' ? '/onboarding?plan=' + (query.get('plan') || 'Pro') : resume
                const { error } = await db.auth.signUp({ email, password, options: { data: { name: field(values,'name') }, emailRedirectTo: redirect(destination) } })
                if (error) throw error
              } else if (mode === 'forgot-password') {
                const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: redirect('/reset-password') })
                if (error) throw error
              } else {
                const { error } = await db.auth.updateUser({ password })
                if (error) throw error
                navigate('/workspace')
              }
            }}>
            {mode === 'register' && <label>Full name<input name="name" required autoComplete="name"/></label>}
            {mode !== 'reset-password' && <label>Email<input name="email" type="email" required autoComplete="email"/></label>}
            {mode !== 'forgot-password' && <label>Password<div className="password-wrap"><input name="password" type={showPassword ? 'text' : 'password'} minLength={mode === 'login' ? 1 : 8} required autoComplete={mode === 'login' ? 'current-password' : 'new-password'}/><button type="button" className="password-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(v => !v)}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>}
          </ActionForm>
          <div className="auth-links">{mode === 'login' && <><Link to="/forgot-password">Forgot password?</Link>{invitation && next ? <Link to={'/register?' + new URLSearchParams({next})}>Create invited account</Link> : <Link to="/join">Apply for membership</Link>}</>}
            {mode !== 'login' && <Link to={'/login' + (next ? '?' + new URLSearchParams({ next }) : '')}>Sign in</Link>}</div>
          {mode === 'login' && <div className="auth-demo-box"><div><b>Want to preview the Smart Gym dashboards?</b><small>Test Gym Owner, Gym Manager, Receptionist, Member, Trainer, and Super Admin in an isolated sandbox.</small></div><Link className="button primary" to="/demo">Explore Demo</Link></div>}
        </Panel></div>
      </div>
    </div>
  </main>
}
function Onboarding({ session, reload }: { session: Session | null; reload: () => Promise<void> }) {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<Record<string, string>>({})
  const [query] = useSearchParams()
  const navigate = useNavigate()
  if (!session) return <Navigate to="/register?setup=owner" replace/>
  const steps = ['Owner account', 'Gym details', 'Operating schedule', 'First membership plan', 'Trial selection', 'Create workspace']
  const input = (name: string, label: string, defaultValue = '', type = 'text') => <label>{label}<input name={name} required type={type} defaultValue={values[name] ?? defaultValue}/></label>
  return <div className="auth container"><Panel title={steps[step]}>
    <p className="eyebrow">STEP {step + 1} OF {steps.length}</p>
    <ActionForm key={step} label={step === 5 ? 'Create gym workspace' : 'Continue'} success="" submit={async form => {
      const updated = { ...values, ...Object.fromEntries([...form].map(([k,v]) => [k, String(v).trim()])) }
      setValues(updated)
      if (step < 5) { setStep(step + 1); return }
      const id = await rpc<string>('create_gym', {
        n: updated.name, s: updated.slug, z: updated.zone, a: updated.address, c: updated.contact,
        o: updated.opens, cl: updated.closes, rest: updated.rest === '' ? [] : updated.rest.split(',').map(Number),
        p: updated.plan, d: Number(updated.days), cost: paise(updated.price), tier: updated.tier,
      })
      localStorage.setItem('fitstreak-gym', id)
      await reload()
      navigate('/admin')
    }}>
      {step === 0 && <div className="notice">Signed in as {session.user.email}. This account will manage the new gym.</div>}
      {step === 1 && <>{input('name','Gym name',brand.name)}<label>Public gym slug<input name="slug" required defaultValue={values.slug ?? brand.slug} pattern="[a-z0-9]+(-[a-z0-9]+)*"/></label>{input('address','Gym address',brand.address)}{input('contact','Gym contact',brand.phone)}</>}
      {step === 2 && <>{input('zone','IANA timezone','Asia/Kolkata')}{input('opens','Opens','06:00','time')}{input('closes','Closes','22:00','time')}<label>Weekly closing days (0 = Sunday, 6 = Saturday)<input name="rest" defaultValue={values.rest ?? '0'} pattern="[0-6](,[0-6])*"/></label></>}
      {step === 3 && <>{input('plan','Plan name','Monthly Membership')}{input('days','Duration in days','30','number')}{input('price','Price in rupees','1500')}</>}
      {step === 4 && <label>Trial plan<select name="tier" defaultValue={values.tier ?? (plans.some(p => p.name === query.get('plan')) ? query.get('plan')! : 'Pro')}>{plans.map(p => <option key={p.name}>{p.name}</option>)}</select></label>}
      {step === 5 && <p>Create {values.name} with the {values.tier} trial and the {values.plan} membership plan.</p>}
    </ActionForm>
    {step > 0 && <button className="button secondary back-button" onClick={() => setStep(step - 1)}>Go back</button>}
  </Panel></div>
}
function Join({ session, reload }: { session: Session | null; reload: () => Promise<void> }) {
  const { slug } = useParams()
  const { pathname, search } = useLocation()
  const [query] = useSearchParams()
  const navigate = useNavigate()
  return <div className="auth container"><Panel title="Activate your gym access">
    {session ? <ActionForm label="Accept invitation" submit={async v => {
      const id = await rpc<string>('accept_activation', { code: field(v,'code'), slug })
      localStorage.setItem('fitstreak-gym',id)
      await reload()
      navigate('/workspace')
    }}><label>Invitation code<input name="code" defaultValue={query.get('code') ?? ''} required pattern="[0-9a-fA-F-]{36}"/></label></ActionForm> : <><p>Use the email address your gym invited, then enter your invitation code.</p><Link className="button primary" to={'/login?' + new URLSearchParams({ next: pathname + search })}>Sign in</Link></>}
  </Panel></div>
}
export function App() {
  const route = useLocation()
  const demoRoute = new URLSearchParams(route.search).get('demo')==='1'
  const roleDashboard = /^\/([^/]+)\/dashboard(?:\/|$)/.exec(route.pathname)
  const exploringDemo = /^\/demo(?:\/|$)/.test(route.pathname) ||
    Boolean(demoRoute && roleDashboard && Object.hasOwn(roles,roleDashboard[1]))
  const [session, setSession] = useState<Session | null>(null)
  const [authReady, setAuthReady] = useState(!db)
  const [access, setAccess] = useState<Access[] | null>(null)
  const [admin, setAdmin] = useState(false)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(() => localStorage.getItem('fitstreak-gym'))
  const [offline, setOffline] = useState(!navigator.onLine)
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update) }
  }, [])
  useEffect(() => {
    if (!db) return
    const { data: { subscription } } = db.auth.onAuthStateChange((_event, next) => {
      setSession(next)
      setAuthReady(true)
    })
    return () => subscription.unsubscribe()
  }, [])
  const userId = session?.user.id
  async function reload() {
    if (!db || !userId) return
    const [affiliations, platform] = await Promise.all([db.from('gym_users').select('gym_id,role,gyms(*)').eq('user_id',userId).is('suspended_at',null), db.rpc('is_platform_admin')])
    if (affiliations.error || platform.error) throw affiliations.error || platform.error
    setAccess(affiliations.data as unknown as Access[])
    setAdmin(Boolean(platform.data))
    setSelected(localStorage.getItem('fitstreak-gym'))
  }
  useEffect(() => {
    const client = db
    if (!client || !userId || exploringDemo) return
    let live = true
    Promise.all([client.from('gym_users').select('gym_id,role,gyms(*)').eq('user_id',userId).is('suspended_at',null), client.rpc('is_platform_admin')]).then(([affiliations, platform]) => {
      if (!live) return
      if (affiliations.error || platform.error) setError(message(affiliations.error || platform.error))
      else { setAccess(affiliations.data as unknown as Access[]); setAdmin(Boolean(platform.data)); setError('') }
    })
    return () => { live = false }
  }, [userId, exploringDemo])
  const active = access?.find(a => a.gym_id === selected) ?? access?.find(a=>a.gyms.slug===brand.slug) ?? access?.[0]
  const activePath = active ? (active.role === 'owner' ? '/admin' : '/' + active.role) : admin ? '/platform-admin' : '/access-pending'
  const wrap = (component: React.ReactNode) => <ClubShell>{component}</ClubShell>
  const gate = (component: React.ReactNode) => !authReady ? wrap(<p className="container notice">Checking your session…</p>) : component
  const protectedPage = (role: Role) => gate(!session ? <Navigate to={route.pathname === '/member/scan' ? '/login?' + new URLSearchParams({next:route.pathname + route.search}) : '/login'} replace/> : error ? wrap(<p className="container notice error">{error}</p>) :
    access === null ? wrap(<p className="container notice">Loading workspaces…</p>) :
      (role === 'super-admin' ? !admin : active?.role !== role) ? <Navigate to={activePath} replace/> :
      <Workspace key={role + active?.gym_id} role={role} gym={active?.gyms ?? demoGyms[0]} access={access} session={session} onSelect={id => { localStorage.setItem('fitstreak-gym', id); setSelected(id) }} onLogout={async () => { await db?.auth.signOut(); setAccess(null); setAdmin(false); localStorage.removeItem('fitstreak-gym') }}/>)
  return <>{offline && !exploringDemo && <div className="offline" role="status">Offline · Live attendance and payments require a connection.</div>}<ToastViewport/><Suspense fallback={<p className="container notice" role="status">Loading workspace…</p>}><Routes>
    <Route path="/" element={wrap(<ClubHome/>)}/>
    <Route path="/about" element={wrap(<ClubAbout/>)}/>
    {(['facilities','training','trainers','gallery'] as const).map(kind=><Route key={kind} path={'/'+kind} element={wrap(<ClubPage title={collections[kind]}><ClubCollection key={kind} kind={kind}/></ClubPage>)}/>)}
    <Route path="/offers" element={wrap(<ClubOffers/>)}/>
    <Route path="/personal-training" element={wrap(<PersonalTraining/>)}/>
    <Route path="/beginner-guide" element={wrap(<BeginnerGuide standalone/>)}/>
    <Route path="/membership" element={wrap(<ClubPage title="Membership"><MembershipCards/></ClubPage>)}/>
    <Route path="/contact" element={wrap(<ClubPage title="Contact and visit"><ClubContact/></ClubPage>)}/>
    <Route path="/join" element={wrap(<ClubJoin/>)}/>
    <Route path="/privacy" element={wrap(<ClubPage title="Privacy"><p>Transformation Fitness & Gym uses membership, attendance and contact information to review applications and operate member accounts. Contact the club about access to your records or privacy requests.</p><Link className="text-link" to="/contact">Contact Transformation Fitness & Gym</Link></ClubPage>)}/>
    <Route path="/terms" element={wrap(<ClubTerms/>)}/>
    {(['login','register','forgot-password','reset-password'] as const).map(mode => <Route key={mode} path={'/' + mode} element={gate(<Auth mode={mode} session={session}/>)}/>)}
    <Route path="/onboarding" element={gate(wrap(<Onboarding session={session} reload={reload}/>))}/>
    <Route path="/access-pending" element={gate(!session ? <Navigate to="/login" replace/> : wrap(<ClubPage title="Activate your access"><p>Open the invitation issued by gym reception to link this account to your membership.</p><div className="actions"><Link className="button secondary" to="/contact">Contact reception</Link><button className="button secondary" onClick={()=>void db?.auth.signOut()}>Sign out</button></div></ClubPage>))}/>
    <Route path="/join/:slug" element={gate(wrap(<Join session={session} reload={reload}/>))}/>
    <Route path="/workspace" element={gate(!session ? <Navigate to="/login" replace/> : error ? wrap(<p className="container notice error">{error}</p>) : access ? <Navigate to={activePath} replace/> : wrap(<p className="container notice">Loading workspaces…</p>))}/>
    <Route path="/demo" element={<DemoLogin/>}/>
    <Route path="/demo/:role/*" element={<DemoWorkspace/>}/>
    {(Object.keys(roles) as Role[]).map(role => <Route key={'role-dashboard-'+role} path={'/'+role+'/dashboard/*'} element={demoRoute?<DemoWorkspace role={role}/>:role==='owner'?<Navigate to="/admin" replace/>:role==='super-admin'?<Navigate to="/platform-admin" replace/>:protectedPage(role)}/>)}
    {(Object.keys(roles) as Role[]).map(role => <Route key={role} path={(role==='owner'?'/admin':role==='super-admin'?'/platform-admin':'/'+role)+'/*'} element={protectedPage(role)}/>)}
    <Route path="/owner/*" element={<Navigate to="/admin" replace/>}/>
    <Route path="/super-admin/*" element={<Navigate to="/platform-admin" replace/>}/>
    <Route path="*" element={wrap(<section className="container section"><h1>Page unavailable</h1><Link to="/">Return home</Link></section>)}/>
  </Routes></Suspense></>
}
