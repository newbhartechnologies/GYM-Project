const demoRoles = new Set(['owner','manager','reception','trainer','member','super-admin'])
const readTables = new Set([
  'gyms','members','plans','membership_plans','memberships','payments','attendance','branches','expenses',
  'gym_holidays','coaching_plans','notifications','member_achievements','gym_users','rewards','reward_redemptions',
  'training_sessions','workout_completions','audit_logs','payment_refunds','renewal_requests','notification_reads','membership_renewal_transactions',
  'club_website','club_admissions','club_enquiries','club_campaigns','club_pricing_references',
  'saas_subscriptions','saas_plans','support_tickets','platform_audit_logs',
  'demo_staff_profiles','demo_member_feedback','demo_feature_flags',
])
const writeTables = new Set(['membership_plans','expenses','coaching_plans','gym_holidays','membership_freezes','rewards','club_enquiries','club_campaigns','support_tickets','demo_member_feedback'])
const deleteTables = new Set(['coaching_plans','expenses','gym_holidays'])
const tenantRpcs = new Set([
  'save_member','assign_trainer','renew_membership','collect_payment','record_payment_refund','request_membership_renewal',
  'review_membership_renewal','check_in','correct_attendance','issue_qr','issue_member_card','check_in_member_card',
  'member_streak','leaderboard','set_leaderboard','set_renewal_reminders','redeem_reward','fulfill_reward',
  'add_branch','update_branch','configure_reminders','set_staff_suspension','save_smart_club_website',
  'review_club_admission','complete_workout','schedule_training_local','set_training_status','upgrade_demo_plan',
  'process_membership_renewal','configure_renewal_policy','mark_notification_read','override_membership_attendance',
])
const platformRpcs=new Set(['manage_subscription','manage_plan','resolve_ticket','toggle_demo_feature'])
const tableRpcs=new Set(['member_streak','leaderboard'])
const identifier=/^[a-z][a-z_0-9]*$/

class RequestError extends Error {
  constructor(status,message) {super(message);this.status=status}
}
export const reject=(status,message)=>{throw new RequestError(status,message)}
function asUser(group,user,fn) {
  return group.engine.transaction(async tx=>{
    await tx.exec('set local role authenticated')
    await tx.query("select set_config('request.jwt.claim.sub',$1,true)",[user])
    return fn(tx)
  })
}
export function publicIdentity(session,expiresAt) {
  const {users,member,branch,...gym}=session.gym
  return {role:session.role,gym,memberId:session.role==='member'?member:undefined,
    gyms:session.group.template.gyms.map(({users,member,branch,...g})=>g),expiresAt}
}
export function selectRole(group,input) {
  if(!demoRoles.has(input.role)) reject(400,'Choose a demo role.')
  const source=group.template
  const requested=input.gym||'demo-iron'
  const gym=source.gyms.find(item=>item.key===requested||item.id===requested)
  if(!gym) reject(400,'Choose a demo gym.')
  return {group,gym,role:input.role,user:input.role==='super-admin'?source.admin:gym.users[input.role]}
}
function runRpc(tx,session,name,args) {
  const platform=session.role==='super-admin'
  if(platform?!platformRpcs.has(name):!tenantRpcs.has(name)) reject(403,'This action is unavailable in this demo role.')
  if(!platform && args.g!==session.gym.id) reject(403,'This session belongs to another demo gym.')
  const keys=Object.keys(args)
  if(keys.some(key=>!identifier.test(key))) reject(400,'Invalid action arguments.')
  const params=keys.map((key,i)=>key+' => $'+(i+1)).join(',')
  return tx.query(tableRpcs.has(name)?`select * from public.${name}(${params})`:`select public.${name}(${params}) as value`,keys.map(key=>args[key]))
    .then(result=>tableRpcs.has(name)?result.rows:result.rows[0]?.value??null)
}
function filterQuery(url,req,columns,session,table,args) {
  const where=[]
  const scope=(key,value)=>{args.push(value);where.push(`${key} = $${args.length}`)}
  if(session.role!=='super-admin') {
    if(columns.has('gym_id')) scope('gym_id',session.gym.id)
    else if(table==='gyms') scope('id',session.gym.id)
  }
  for(const [key,value] of url.searchParams) {
    if(['select','order','limit','offset'].includes(key)) continue
    if(!columns.has(key)) reject(400,'Unknown filter column.')
    if(value.startsWith('eq.')) scope(key,value.slice(3))
    else if(value==='is.null') where.push(key+' is null')
    else reject(400,'Unsupported demo filter.')
  }
  const fields=url.searchParams.get('select')||'*'
  const projection=fields==='*'?'*':fields.split(',').map(column=>{
    if(!columns.has(column)) reject(400,'Unknown output column.')
    return column
  }).join(',')
  const order=url.searchParams.get('order')?.split('.') || []
  if(order.length && (!columns.has(order[0]) || !['asc','desc'].includes(order[1]))) reject(400,'Unsupported demo sort.')
  const ordering=order.length?` order by ${order[0]} ${order[1]}`:''
  const limit=Math.min(500,Math.max(1,Number(url.searchParams.get('limit')||500)))
  const offset=Math.max(0,Number(url.searchParams.get('offset')||0))
  if(!Number.isSafeInteger(limit)||!Number.isSafeInteger(offset)) reject(400,'Invalid page.')
  return {where:where.length?' where '+where.join(' and '):'',projection,ordering,limit,offset,
    object:req.headers.accept?.includes('vnd.pgrst.object')}
}
async function runTable(tx,session,table,url,req,values) {
  const columns=session.group.template.tables[table]
  if(!columns) reject(404,'Demo records are unavailable.')
  const method=req.method
  if((method==='GET'&&!readTables.has(table)) || (method==='DELETE'&&!deleteTables.has(table)) || ((method==='POST'||method==='PATCH')&&!writeTables.has(table))) reject(403,'This demo operation is unavailable.')
  if(session.role==='super-admin' && !['gyms','branches','saas_subscriptions','saas_plans','support_tickets','platform_audit_logs','demo_feature_flags'].includes(table)) {
    reject(403,'Demo platform administrators cannot read member records.')
  }
  const args=[]
  if(method==='GET') {
    const q=filterQuery(url,req,columns,session,table,args)
    const result=await tx.query(`select to_jsonb(demo_row) as row from (select ${q.projection} from public.${table}${q.where}${q.ordering} limit ${q.limit} offset ${q.offset}) demo_row`,args)
    const rows=result.rows.map(item=>item.row)
    return q.object?rows[0]??null:rows
  }
  if(method==='DELETE') {
    const q=filterQuery(url,req,columns,session,table,args)
    if(!q.where) reject(400,'Filter required to delete demo record.')
    const result=await tx.query(`with affected as (delete from public.${table}${q.where} returning ${q.projection}) select to_jsonb(affected) as row from affected`,args)
    const rows=result.rows.map(item=>item.row)
    return q.object?rows[0]??null:rows
  }
  if(!['POST','PATCH'].includes(method)) reject(405,'Unsupported demo operation.')
  const keys=Object.keys(values)
  if(!keys.length || keys.some(key=>!columns.has(key))) reject(400,'Invalid record fields.')
  if(values.gym_id!==undefined && values.gym_id!==session.gym.id) reject(403,'This session belongs to another demo gym.')
  args.push(...keys.map(key=>values[key]))
  const q=filterQuery(url,req,columns,session,table,args)
  const result=method==='POST'
    ? await tx.query(`with affected as (insert into public.${table}(${keys.join(',')}) values(${keys.map((_,i)=>'$'+(i+1)).join(',')}) returning ${q.projection}) select to_jsonb(affected) as row from affected`,args.slice(0,keys.length))
    : await tx.query(`with affected as (update public.${table} set ${keys.map((key,i)=>key+'=$'+(i+1)).join(',')}${q.where} returning ${q.projection}) select to_jsonb(affected) as row from affected`,args)
  const rows=result.rows.map(item=>item.row)
  return q.object?rows[0]??null:rows
}

export async function runAction(session,url,method,headers,input) {
  const route=url.pathname.slice('/api/demo/'.length)
  if(route==='simulate-qr' && method==='POST') {
    if(session.role!=='member') reject(403,'Member access required.')
    const qr=await asUser(session.group,session.gym.users.owner,tx=>
      tx.query('select public.issue_qr($1,$2) as token',[session.gym.id,session.gym.branch]))
    const result=await asUser(session.group,session.user,tx=>runRpc(tx,session,'check_in',{
      g:session.gym.id,m:null,b:null,token:qr.rows[0].token,
    }))
    return [200,result]
  } else if(route==='visitor' && method==='POST') {
    if(!['owner','manager','reception'].includes(session.role)) reject(403,'Reception access required.')
    if(!['visit','trial'].includes(input.topic)) reject(400,'Select a visitor type.')
    const result=await session.group.engine.query('insert into club_enquiries(gym_id,name,email,topic,message) values($1,$2,$3,$4,$5) returning id',
      [session.gym.id,input.name,input.email,input.topic,input.notes])
    return [201,result.rows[0]]
  } else if(route==='simulate-reminder' && method==='POST') {
    if(!['owner','manager','reception'].includes(session.role)) reject(403,'Staff access required.')
    const result=await asUser(session.group,session.user,tx=>tx.query(
      "select public.gym_role($1) in ('owner','reception') as allowed",[session.gym.id]))
    if(!result.rows[0].allowed) reject(403,'Staff access required.')
    const notice=await session.group.engine.query(`
      insert into notifications(gym_id,member_id,message,delivery_key,reminder_term_id)
      select t.gym_id,t.member_id,
        format('Demo WhatsApp renewal reminder: your membership ends on %s.',t.ends),
        'demo-whatsapp:'||t.id::text||':'||(now() at time zone g.timezone)::date::text,t.id
      from memberships t join gyms g on g.id=t.gym_id
      where t.gym_id=$1 and t.id=$2
      on conflict do nothing returning id`,[session.gym.id,input.term])
    return [200,{recorded:notice.rows.length>0}]
  } else if(route.startsWith('rest/v1/rpc/') && method==='POST') {
    const args=input
    const action=route.slice('rest/v1/rpc/'.length)
    const result=action==='delete_demo_member'?await removeDemoMember(session,args):await asUser(session.group,session.user,tx=>runRpc(tx,session,action,args))
    return [200,result]
  } else if(route.startsWith('rest/v1/')) {
    const table=route.slice('rest/v1/'.length)
    if(!identifier.test(table)) reject(404,'Unknown demo resource.')
    const values=method==='GET'?{}:input
    const result=await asUser(session.group,session.user,tx=>runTable(tx,session,table,url,{method,headers},values))
    return [method==='POST'?201:200,result]
  } else reject(404,'Unknown demo action.')
}

export function demoError(error) {
  const denied=error.code==='42501'||(error.code==='P0001'&&(/access required|access denied/i).test(error.message))
  const status=error instanceof RequestError?error.status:denied?403:error.code?400:500
  if(status===500) console.error('Demo server error:',error)
  return [status,{code:error.code??String(status),message:status===500?'The demo workspace could not be loaded.':error.message,details:null,hint:null}]
}

async function removeDemoMember(session,{g,m}) {
  if(session.role!=='owner'||g!==session.gym.id) reject(403,'Demo owner access required.')
  return session.group.engine.transaction(async tx=>{
    const member=await tx.query('select user_id from members where gym_id=$1 and id=$2 for update',[g,m])
    if(!member.rows.length || member.rows[0].user_id) reject(400,'The demo login profile must stay available.')
    await tx.query('delete from notification_reads where gym_id=$1 and notification_id in (select id from notifications where gym_id=$1 and member_id=$2)',[g,m])
    for(const table of ['membership_renewal_transactions','payment_refunds','payments','workout_completions','coaching_plans','training_sessions','member_card_tokens','demo_member_feedback',
      'reward_redemptions','renewal_requests','club_admissions','activation_codes','membership_freezes',
      'attendance','attendance_streaks','member_achievements','notifications','memberships']) {
      await tx.query(`delete from public.${table} where gym_id=$1 and member_id=$2`,[g,m])
    }
    await tx.query('delete from members where gym_id=$1 and id=$2',[g,m])
    return null
  })
}

