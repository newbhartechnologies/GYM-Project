import { randomBytes, randomUUID } from 'node:crypto'
import { PGlite } from '@electric-sql/pglite'
import { readFile, readdir } from 'node:fs/promises'
import { makeTemplate } from './seed.mjs'
import { demoError, publicIdentity, reject, runAction, selectRole } from './actions.mjs'

const migrations = new URL('../supabase/migrations/', import.meta.url)
async function loadMigrations() {
  const files=(await readdir(migrations)).filter(name=>name.endsWith('.sql')).sort()
  return Promise.all(files.map(file=>readFile(new URL(file,migrations),'utf8')))
}

const cookieName='gym_demo_session'
const idleMs=20*60*1000
const lifetimeMs=2*60*60*1000
const token=()=>randomBytes(32).toString('base64url')

function send(res,status,value,headers={}) {
  res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store',...headers})
  res.end(status===204?'':JSON.stringify(value))
}
function cookie(value,secure,maxAge=Math.floor(lifetimeMs/1000)) {
  return `${cookieName}=${value}; Path=/api/demo; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure?'; Secure':''}`
}
async function body(req) {
  const pieces=[]
  let length=0
  for await (const piece of req) {
    length+=piece.length
    if(length>128000) reject(413,'Demo request is too large.')
    pieces.push(piece)
  }
  try {
    const result=JSON.parse(Buffer.concat(pieces).toString()||'{}')
    if(!result || typeof result!=='object' || Array.isArray(result)) reject(400,'An object is required.')
    return result
  } catch {reject(400,'A JSON object is required.')}
}
function ttl(group) {return Math.min(group.last+idleMs,group.created+lifetimeMs)}
export function createDemoServer({origin,maxSandboxes=16}={}) {
  const sessions=new Map()
  const groups=new Set()
  let templatePromise
  let templateDay
  const formatter=new Intl.DateTimeFormat('en-CA',{dateStyle:'short',timeZone:'Asia/Kolkata'})
  function template() {
    const day=formatter.format(new Date())
    if(!templatePromise||templateDay!==day) {
      templateDay=day
      templatePromise=loadMigrations().then(migrations=>makeTemplate(migrations,randomUUID)).catch(error=>{if(templateDay===day) templatePromise=undefined;throw error})
    }
    return templatePromise
  }
  async function dispose(group) {
    if(!groups.delete(group)) return
    if(group.session) sessions.delete(group.session.id)
    const engine=await group.ready.catch(()=>null)
    if(engine) await engine.close()
  }
  const cleanup=setInterval(()=>{
    for(const group of groups) if(Date.now()>=ttl(group)) void dispose(group).catch(()=>undefined)
  },60000)
  cleanup.unref()

  async function handle(req,res) {
    const url=new URL(req.url,'http://localhost')
    if(!url.pathname.startsWith('/api/demo/')) return false
    try {
      const secure=Boolean(req.socket.encrypted)||origin?.startsWith('https:')
      const expectedOrigin=origin||(secure?'https://':'http://')+req.headers.host
      if(req.method!=='GET' && req.headers.origin!==expectedOrigin) reject(403,'Open the demo from this website.')
      const received=req.headers.cookie?.split(';').map(part=>part.trim()).find(part=>part.startsWith(cookieName+'='))?.slice(cookieName.length+1)
      let session=sessions.get(received)
      if(session && Date.now()>=ttl(session.group)){await dispose(session.group);session=undefined}
      const route=url.pathname.slice('/api/demo/'.length)
      if(route==='launch' && req.method==='POST') {
        const input=await body(req)
        const source=session?.group.template??await template()
        let group=session?.group
        const selection=selectRole(group??{template:source},input)
        if(!group) {
          if(groups.size>=maxSandboxes) reject(503,'All demo workspaces are in use. Please try again shortly.')
          group={template:source,created:Date.now(),last:Date.now(),ready:PGlite.create({loadDataDir:source.image})}
          groups.add(group)
          try{group.engine=await group.ready}catch(error){await dispose(group);throw error}
        }
        if(group.session) sessions.delete(group.session.id)
        const next={...selection,group,id:token()}
        group.last=Date.now();group.session=next;sessions.set(next.id,next)
        send(res,200,publicIdentity(next,ttl(group)),{'Set-Cookie':cookie(next.id,secure)})
        return true
      }
      if(route==='exit' && req.method==='POST') {
        if(session) await dispose(session.group)
        send(res,204,null,{'Set-Cookie':cookie('',secure,0)})
        return true
      }
      if(!session) reject(401,'Launch a demo role to start a session.')
      if(req.method!=='GET') session.group.last=Date.now()
      if(route==='session' && req.method==='GET') send(res,200,publicIdentity(session,ttl(session.group)))
      else if(route==='touch' && req.method==='POST') send(res,204,null)
      else if(route==='reset' && req.method==='POST') {
        const group=session.group
        sessions.delete(session.id)
        await group.engine.close()
        group.ready=PGlite.create({loadDataDir:group.template.image})
        try{group.engine=await group.ready}catch(error){await dispose(group);throw error}
        session={...session,id:token()}
        group.session=session
        sessions.set(session.id,session)
        send(res,200,publicIdentity(session,ttl(session.group)),{'Set-Cookie':cookie(session.id,secure)})
      } else {
        const input=req.method==='GET'?{}:await body(req)
        const [status,result]=await runAction(session,url,req.method,req.headers,input)
        send(res,status,result)
      }
    } catch(error) {
      send(res,...demoError(error))
    }
    return true
  }
  return {handle,async close(){clearInterval(cleanup);await Promise.all([...groups].map(dispose))}}
}

export function demoMiddleware() {
  const server=createDemoServer({origin:process.env.DEMO_PUBLIC_ORIGIN})
  const setup=app=>{
    app.middlewares.use((req,res,next)=>{void server.handle(req,res).then(handled=>{if(!handled) next()},next)})
    app.httpServer?.once('close',()=>{void server.close().catch(console.error)})
  }
  return {name:'isolated-gym-demo',configureServer:setup,configurePreviewServer:setup}
}
