import assert from 'node:assert/strict'
import { test } from 'node:test'
import { makeDemoProxy } from '../api/demo-proxy.js'

function response() {
  return {
    headers:{},statusCode:200,
    setHeader(key,value){this.headers[key.toLowerCase()]=value},
    writeHead(status,headers){this.statusCode=status;for(const [key,value] of Object.entries(headers))this.setHeader(key,value)},
    end(payload){this.body=payload?.toString()},
  }
}
test('Vercel forwards the demo route and preserves only the demo session cookie',async()=>{
  const session='gym_demo_session='+'x'.repeat(43)
  const proxy=makeDemoProxy('https://demo.example.test',async (url,options)=>{
    assert.equal(url.href,'https://demo.example.test/api/demo/rest/v1/members?select=id&order=id.asc')
    assert.equal(options.method,'POST')
    assert.equal(options.body,'{"name":"Sample"}')
    assert.equal(options.headers.get('origin'),'https://gym.example.test')
    assert.equal(options.headers.get('cookie'),session)
    assert.equal(options.headers.get('authorization'),null)
    const headers=new Headers({'Content-Type':'application/json'})
    headers.append('Set-Cookie',session+'; Secure; HttpOnly; Path=/api/demo')
    headers.append('Set-Cookie','unrelated=value')
    return new Response('{"ok":true}',{headers,status:201})
  })
  const res=response()
  await proxy({method:'POST',url:'/api/demo-proxy?demo_path=rest/v1/members&select=id',query:{demo_path:'rest/v1/members',select:'id',order:'id.asc'},headers:{
    origin:'https://gym.example.test',cookie:'production=private; '+session,authorization:'Bearer private','content-type':'application/json',
  },body:{name:'Sample'}},res)
  assert.equal(res.statusCode,201)
  assert.equal(res.body,'{"ok":true}')
  assert.deepEqual(res.headers['set-cookie'],[session+'; Secure; HttpOnly; Path=/api/demo'])
  assert.equal(res.headers['cache-control'],'no-store')
})
test('Vercel returns JSON for absent configuration and rejects invalid proxy paths',async()=>{
  const req={url:'/api/demo-proxy?demo_path=../private',method:'GET',headers:{}}
  const absent=response()
  await makeDemoProxy(undefined)(req,absent)
  assert.equal(absent.statusCode,503)
  assert.match(absent.body,/not configured/)
  const invalid=response()
  await makeDemoProxy('https://demo.example.test',()=>assert.fail('Invalid path reached upstream'))(req,invalid)
  assert.equal(invalid.statusCode,404)
})
