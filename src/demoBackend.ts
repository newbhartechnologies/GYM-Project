import { createClient } from '@supabase/supabase-js'
import type { Gym, Role } from './model'

type DemoGym = Gym & {key:string}
export type DemoSession = {role:Role; gym:DemoGym; gyms:DemoGym[]; memberId?:string; expiresAt:number|null}
type Selection = {role:Role; gym:string}
type Reply = [status:number, body:unknown]
const api = '/api/demo/'
const browserKey = 'fitstreak-demo-browser'
const sessionKey = 'fitstreak-demo-selection'
const exitedKey = 'fitstreak-demo-exited'
let worker: Worker | undefined
let nextId = 0
const pending = new Map<number, {resolve:(result:Reply)=>void; reject:(error:Error)=>void}>()

function localWorker() {
  if (worker) return worker
  const instance = new Worker(new URL('./LocalDemo.worker.mjs', import.meta.url), {type:'module'})
  instance.onmessage = ({data}) => {
    pending.get(data.id)?.resolve(data.result)
    pending.delete(data.id)
  }
  instance.onerror = () => {
    instance.terminate()
    worker = undefined
    const error = new Error('The browser demo could not start. Reload the page and try again.')
    for (const request of pending.values()) request.reject(error)
    pending.clear()
  }
  worker = instance
  return instance
}

export const usingBrowserDemo = () => sessionStorage.getItem(browserKey) === '1'

async function browserFetch(request:Request) {
  const method = request.method
  const body = request.body ? await request.json() : undefined
  const id = ++nextId
  const url = new URL(request.url)
  const selection = JSON.parse(sessionStorage.getItem(sessionKey) ?? 'null') as Selection|null
  const instance = localWorker()
  request.signal.throwIfAborted()
  const [status, data] = await new Promise<Reply>((resolve,reject) => {
    pending.set(id,{resolve,reject})
    instance.postMessage({id,path:url.pathname+url.search,method,headers:{accept:request.headers.get('accept')},body,selection})
  })
  request.signal.throwIfAborted()
  if (status < 300 && url.pathname === api+'launch') {
    const identity = data as DemoSession
    sessionStorage.setItem(sessionKey,JSON.stringify({role:identity.role,gym:identity.gym.key}))
  }
  return new Response(status === 204 ? null : JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}})
}

class DemoUnavailable extends Error {
  constructor() { super('The hosted demo is unavailable. Launch the browser demo to keep exploring.') }
}

async function demoFetch(input:RequestInfo|URL,init?:RequestInit,forceBrowser=false) {
  const request = new Request(input instanceof Request ? input : new URL(input,location.origin),init)
  const url = new URL(request.url)
  if (url.origin !== location.origin || !url.pathname.startsWith(api)) throw new Error('This request is outside the demo.')
  if (forceBrowser || usingBrowserDemo()) return browserFetch(request)
  try {
    const timeout = url.pathname === api+'session' ? 5000 : url.pathname === api+'launch' ? 12000 : 25000
    const response = await fetch(request,{cache:'no-store',credentials:'same-origin',redirect:'error',
      signal:AbortSignal.any([request.signal,AbortSignal.timeout(timeout)])})
    if (response.status >= 500 || [404,405].includes(response.status) || (
      response.status !== 204 && !response.headers.get('content-type')?.includes('application/json')
    )) throw new DemoUnavailable()
    return response
  } catch {
    request.signal.throwIfAborted()
    throw new DemoUnavailable()
  }
}

export const demoClient = createClient(location.origin+'/api/demo','demo-only',{
  global:{fetch:demoFetch},
  auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false,storageKey:'isolated-gym-demo'},
})

export async function demoRequest<T>(endpoint:string,values?:Record<string,unknown>,signal?:AbortSignal,forceBrowser=false):Promise<T> {
  if(endpoint==='session' && sessionStorage.getItem(exitedKey)==='1') {
    throw Object.assign(new Error('Launch a demo role to start a session.'),{status:401})
  }
  const response=await demoFetch(api+endpoint,{
    method:values?'POST':'GET',headers:values?{'Content-Type':'application/json'}:undefined,
    body:values?JSON.stringify(values):undefined,signal,
  },forceBrowser)
  if(response.status===204) return undefined as T
  const data=await response.json().catch(()=>null)
  if(endpoint==='launch' && !forceBrowser && !usingBrowserDemo() && (
    response.status===401 || data?.message==='Open the demo from this website.' ||
    (values?.role==='manager' && data?.message==='Choose a demo role.')
  )) throw new DemoUnavailable()
  if(!response.ok) throw Object.assign(new Error(data?.message??'This demo action could not be completed.'),{status:response.status})
  if(['launch','session','reset'].includes(endpoint) && (!data?.gym?.id || !data?.role || !data?.gyms?.length)) {
    throw new DemoUnavailable()
  }
  return data as T
}

export async function launchDemo(values:Record<string,unknown>,signal?:AbortSignal,forceBrowser=false) {
  try {
    const identity = await demoRequest<DemoSession>('launch',values,signal,forceBrowser)
    if (forceBrowser) sessionStorage.setItem(browserKey,'1')
    sessionStorage.removeItem(exitedKey)
    return identity
  } catch (error) {
    if (forceBrowser || usingBrowserDemo() || !(error instanceof DemoUnavailable)) throw error
    return launchDemo(values,signal,true)
  }
}

export async function getDemoSession(signal:AbortSignal) {
  try {
    return await demoRequest<DemoSession>('session',undefined,signal)
  } catch (error) {
    if (error instanceof DemoUnavailable) return undefined
    if ((error as {status?:number}).status===401) return null
    throw error
  }
}

export async function exitDemo() {
  sessionStorage.setItem(exitedKey,'1')
  sessionStorage.removeItem(sessionKey)
  // A hosted cookie is scoped to the demo API and will also expire server-side.
  if (!usingBrowserDemo()) await demoRequest('exit',{}).catch(() => undefined)
}
