const demoCookie=/^gym_demo_session=[A-Za-z0-9_-]{43}$/
const forwardedHeaders=['accept','content-type','content-profile','origin','prefer','range','range-unit']
const methods=new Set(['GET','POST','PATCH','DELETE'])

function error(res,status,message) {
  res.writeHead(status,{'Cache-Control':'no-store','Content-Type':'application/json'})
  res.end(JSON.stringify({message}))
}

export function makeDemoProxy(backend,fetchUpstream=fetch) {
  return async (req,res)=>{
    if(!backend) return error(res,503,'The hosted demo backend is not configured.')
    let origin
    try {
      origin=new URL(backend)
      if(origin.protocol!=='https:'||origin.username||origin.password||origin.pathname!=='/'||origin.search||origin.hash) throw new Error()
    } catch {
      return error(res,503,'The hosted demo backend URL is invalid.')
    }
    if(!methods.has(req.method)) return error(res,405,'Unsupported demo request.')
    const incoming=new URL(req.url,'http://localhost')
    const directPath=incoming.pathname.startsWith('/api/demo/')?incoming.pathname.slice('/api/demo/'.length):undefined
    const path=directPath??req.query?.demo_path??incoming.searchParams.get('demo_path')
    if(typeof path!=='string'||!/^[a-z0-9_-]+(?:\/[a-z0-9_-]+)*$/i.test(path)) return error(res,404,'Unknown demo endpoint.')
    const target=new URL('/api/demo/'+path,origin)
    for(const [key,value] of incoming.searchParams) if(key!=='demo_path') target.searchParams.append(key,value)
    for(const [key,value] of Object.entries(req.query??{})) {
      if(key==='demo_path'||incoming.searchParams.has(key)) continue
      for(const item of Array.isArray(value)?value:[value]) if(typeof item==='string') target.searchParams.append(key,item)
    }
    const headers=new Headers()
    for(const name of forwardedHeaders) {
      if(typeof req.headers[name]==='string') headers.set(name,req.headers[name])
    }
    const cookie=req.headers.cookie?.split(';').map(item=>item.trim()).find(item=>demoCookie.test(item))
    if(cookie) headers.set('cookie',cookie)
    const signal=AbortSignal.timeout(25000)
    try{
      const value=req.body
      const body=req.method==='GET'||value==null?undefined:typeof value==='string'||Buffer.isBuffer(value)?value:JSON.stringify(value)
      const upstream=await fetchUpstream(target,{method:req.method,headers,body,signal,redirect:'error'})
      const payload=Buffer.from(await upstream.arrayBuffer())
      res.setHeader('Cache-Control','no-store')
      res.setHeader('Content-Type',upstream.headers.get('content-type')||'application/json')
      const session=upstream.headers.getSetCookie().filter(value=>value.startsWith('gym_demo_session='))
      if(session.length) res.setHeader('Set-Cookie',session)
      res.statusCode=upstream.status
      res.end(payload)
    }catch{
      error(res,502,'The hosted demo backend could not be reached. Please try again shortly.')
    }
  }
}

export default makeDemoProxy(process.env.DEMO_BACKEND_URL)
