import { createServer } from 'node:http'
import { createDemoServer } from './server.mjs'

const origin=process.env.DEMO_PUBLIC_ORIGIN
const publicUrl=origin ? URL.parse(origin) : null
if(!publicUrl || !['http:','https:'].includes(publicUrl.protocol) || publicUrl.origin!==origin) {
  throw new Error('Set DEMO_PUBLIC_ORIGIN to the exact website origin, without a trailing slash.')
}
const demo=createDemoServer({origin})
const port=Number(process.env.PORT||8788)
const server=createServer((req,res)=>{
  void demo.handle(req,res).then(handled=>{
    if(!handled){res.writeHead(404);res.end()}
  }).catch(()=>{
    if(!res.headersSent) res.writeHead(500)
    res.end()
  })
})
server.listen(port,process.env.DEMO_HOST||'127.0.0.1')
for(const signal of ['SIGTERM','SIGINT']) process.once(signal,()=>server.close(()=>{void demo.close()}))
