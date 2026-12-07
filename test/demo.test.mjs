import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { test } from 'node:test'
import { createDemoServer } from '../demo/server.mjs'

test('demo visitor isolation, role revocation, simultaneous scans and reset', async t=>{
  const demo=createDemoServer()
  const http=createServer((req,res)=>void demo.handle(req,res).then(handled=>{if(!handled){res.writeHead(404);res.end()}}))
  await new Promise(resolve=>http.listen(0,'127.0.0.1',resolve))
  t.after(async()=>{http.closeAllConnections();await new Promise(resolve=>http.close(resolve));await demo.close()})
  const origin='http://127.0.0.1:'+http.address().port
  function visitor() {
    let cookie=''
    return {
      async call(path,body,oldCookie) {
        const response=await fetch(origin+'/api/demo/'+path,{method:body===undefined?'GET':'POST',
          headers:{Origin:origin,'Content-Type':'application/json',Cookie:oldCookie??cookie},
          body:body===undefined?undefined:JSON.stringify(body)})
        if(response.headers.has('set-cookie')) cookie=response.headers.get('set-cookie').split(';')[0]
        return {status:response.status,data:response.status===204?null:await response.json()}
      },
      cookie:()=>cookie,
    }
  }
  const first=visitor(),second=visitor()
  assert.equal((await first.call('rest/v1/members')).status,401)
  const owner=(await first.call('launch',{role:'owner'})).data
  assert.ok(owner.gym?.id,JSON.stringify(owner))
  const group=owner.gym.id
  assert.equal((await first.call('rest/v1/members')).data.length,150)
  assert.deepEqual((await first.call('rest/v1/members?gym_id=eq.'+owner.gyms[1].id)).data,[])
  assert.equal((await first.call('rest/v1/rpc/save_member',{g:owner.gyms[1].id,m:null,n:'Forbidden',ph:'',st:'active',days:[1]})).status,403)
  assert.equal((await first.call('rest/v1/rpc/save_member',{g:group,m:null,n:'Demo Only',ph:'',st:'active',days:[1]})).status,200)
  await second.call('launch',{role:'owner'})
  assert.equal((await second.call('rest/v1/members')).data.length,150)
  assert.equal((await first.call('rest/v1/members')).data.length,151)
  const old=first.cookie()
  const member=(await first.call('launch',{role:'member'})).data
  assert.equal((await first.call('rest/v1/members',undefined,old)).status,401)
  assert.equal((await first.call('rest/v1/members')).data.length,1)
  assert.equal((await first.call('rest/v1/rpc/collect_payment',{g:group,subscription:null,value:100,payment_method:'cash',request:crypto.randomUUID()})).status,403)
  const scan=await Promise.all([first.call('simulate-qr',{}),first.call('simulate-qr',{})])
  assert.equal(scan.filter(r=>r.data.recorded).length,1)
  assert.equal(scan.filter(r=>r.data.total===26).length,2)
  await first.call('reset',{})
  const stats=(await first.call('rest/v1/rpc/member_streak',{g:group,m:member.memberId})).data[0]
  assert.equal(stats.total,25)
  await first.call('launch',{role:'trainer'})
  assert.equal((await first.call('rest/v1/members')).data.length,12)
  const feedbackRows=(await first.call('rest/v1/demo_member_feedback')).data
  assert.equal(feedbackRows.length,3)
  await first.call('launch',{role:'member'})
  assert.equal((await first.call('rest/v1/demo_staff_profiles')).data.length,4)
  assert.equal((await first.call('rest/v1/demo_member_feedback',{gym_id:group,member_id:member.memberId,category:'workout',rating:5,message:'Great demo workout cues!'})).status,201)
  assert.equal((await first.call('rest/v1/rpc/toggle_demo_feature',{feature:'qr_attendance',is_enabled:false})).status,403)
  await first.call('launch',{role:'reception'})
  assert.deepEqual((await first.call('rest/v1/expenses')).data,[])
  assert.equal((await first.call('visitor',{name:'Sample Walker',email:'sample@example.test',topic:'trial',notes:'Evening sample trial request.'})).status,201)
  await first.call('launch',{role:'super-admin'})
  assert.equal((await first.call('rest/v1/members')).status,403)
  assert.equal((await first.call('rest/v1/gyms')).data.length,2)
  assert.equal((await first.call('rest/v1/demo_feature_flags')).data.length,5)
  assert.equal((await first.call('rest/v1/rpc/toggle_demo_feature',{feature:'qr_attendance',is_enabled:false})).status,200)
  await first.call('exit',{})
  assert.equal((await first.call('session')).status,401)
})
