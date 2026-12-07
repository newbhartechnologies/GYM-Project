import { useEffect, useState } from 'react'
import { ActionForm, Panel, SkeletonGrid } from './Public'
import { collections, publicUrl, type Collection, type Content, type Entry } from './Club'
import { field, localDay, message, money, paise, type Gym } from './model'
import { useWorkspaceBackend } from './WorkspaceBackend'
import { demoRequest } from './demoBackend'
import { brand } from './brand'

const settings = [
  ['businessName','Public business name'],['headline','Hero headline'],['heroDescription','Hero description'],['heroImage','Approved hero photograph URL'],
  ['heroVideo','Approved hero video URL'],['logo','Original logo URL'],['about','About the club'],['address','Verified address'],
  ['phone','Phone number'],['whatsapp','Confirmed WhatsApp number with country code'],['hours','Opening hours'],
  ['map','Google Maps directions URL'],['mapEmbed','Verified Google Maps embed URL'],['instagram','Instagram URL'],['facebook','Facebook URL'],['announcement','Announcement'],
  ['seoDescription','SEO description'],['ogImage','Social preview image URL'],['terms','Membership terms'],
  ['personalTraining','Personal training information'],['beginnerGuide','Additional beginner guide content'],
] as const
const longFields = new Set(['headline','heroDescription','about','hours','terms','seoDescription','personalTraining','beginnerGuide'])
const urlFields = new Set(['heroImage','heroVideo','logo','map','mapEmbed','instagram','facebook','ogImage'])
const uploadTypes: Record<string,string> = {'image/webp':'webp','image/jpeg':'jpg','image/png':'png','image/avif':'avif','video/mp4':'mp4','video/webm':'webm'}
function MediaUpload({gym,onUpload,video=false}: {gym:string;onUpload:(url:string)=>void;video?:boolean}) {
  const {db}=useWorkspaceBackend()
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  return <><label>Upload approved {video?'video':'image'} to public media<input type="file" disabled={busy} accept={video?'video/mp4,video/webm':'image/webp,image/jpeg,image/png,image/avif'} onChange={async e=>{
    const file=e.currentTarget.files?.[0]
    if(!file) return
    setError('')
    const extension=uploadTypes[file.type]
    if(!extension || file.size>20*1024*1024 || (video ? !file.type.startsWith('video/') : !file.type.startsWith('image/'))) {setError('Select an accepted file under 20 MB.');return}
    setBusy(true)
    try{
      const bucket=db!.storage.from('club-public-media')
      const path=gym+'/'+crypto.randomUUID()+'.'+extension
      const {error}=await bucket.upload(path,file)
      if(error) throw error
      onUpload(bucket.getPublicUrl(path).data.publicUrl)
    }catch(error){setError(message(error))}finally{setBusy(false)}
  }}/></label>{busy && <small role="status">Uploading…</small>}{error && <p className="notice error" role="alert">{error}</p>}</>
}
export function ClubManagement({gym,demo}: {gym:Gym;demo:boolean}) {
  const {db,rpc}=useWorkspaceBackend()
  const [content,setContent]=useState<Content | null>(null)
  const [tab,setTab]=useState<Collection | ''>('')
  const [error,setError]=useState('')
  const [published,setPublished]=useState('')
  useEffect(()=>{
    if(!db) return
    let live=true
    db.from('club_website').select('draft,published_at').eq('gym_id',gym.id).maybeSingle().then(({data,error})=>{
      if(!live) return
      if(error) setError(message(error))
      else {setContent(data?.draft ?? {});setPublished(data?.published_at ?? '')}
    })
    return ()=>{live=false}
  },[db,gym.id])
  if(error) return <p className="notice error" role="alert">{error}</p>
  if(!content) return <SkeletonGrid/>
  const rows=tab?content[tab] ?? []:[]
  function changeRows(next: Entry[]) {if(tab) setContent({...content,[tab]:next})}
  function reorder(index:number,offset:number) {
    const next=[...rows]
    ;[next[index],next[index+offset]]=[next[index+offset],next[index]]
    changeRows(next)
  }
  return <Panel title="Edit the public website">
    <p>{demo?'Publishing saves a snapshot in this demo workspace.':gym.slug===brand.slug?'Changes go live when you publish.':'This workspace stores its own draft. The public Transformation Gym site reads its dedicated workspace.'}</p>
    {published && <p>Last published {new Date(published).toLocaleString()}</p>}
    <label>Content section<select value={tab} onChange={e=>setTab(e.target.value as Collection|'')}><option value="">Site details</option>{Object.entries(collections).filter(([key])=>key!=='offers').map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
    <ActionForm label="Save website changes" success="Website changes saved." submit={async v=>{
      for(const [key,label] of settings) if(urlFields.has(key) && content[key] && !publicUrl(content[key])) throw new Error(label+' must be a public HTTPS URL.')
      for(const key of Object.keys(collections) as Collection[]) for(const row of content[key] ?? []) {
        if(!row.title.trim()||!row.description.trim()) throw new Error(`Enter a title and description for every entry in ${collections[key].toLowerCase()}.`)
        if(row.image&&!publicUrl(row.image)) throw new Error('Use public HTTPS image URLs.')
      }
      const publish=field(v,'visibility')==='published'
      await rpc('save_smart_club_website',{g:gym.id,content,publish})
      if(publish) setPublished(new Date().toISOString())
    }}>
      {tab==='' ? <div className="club-edit-fields">{settings.map(([key,label])=><label key={key}>{label}{longFields.has(key)?
        <textarea value={content[key] ?? ''} maxLength={3000} onChange={e=>setContent({...content,[key]:e.target.value})}/>:
        <input type={urlFields.has(key)?'url':'text'} value={content[key] ?? ''} maxLength={600} onChange={e=>setContent({...content,[key]:e.target.value})}/>}</label>)}
        {!demo && (['heroImage','heroVideo','logo','ogImage'] as const).map(key=><div key={key}><small>{settings.find(row=>row[0]===key)?.[1]}</small><MediaUpload gym={gym.id} video={key==='heroVideo'} onUpload={url=>setContent(prev=>({...prev,[key]:url}))}/></div>)}</div> :
        <>{rows.map((row,index)=><fieldset key={index}><legend>Entry {index+1}</legend><div className="club-edit-fields">{([['title','Title'],['description','Description or verified details'],['category','Category'],['image','Approved image URL'],...(tab==='training'?[['approach','Training approach'],['experience','Suitable experience level'],['commitment','Expected commitment'],['trainer','Assigned trainer (optional)']]:[])] as [keyof Entry,string][]).map(([key,label])=><label key={key}>{label}<input value={row[key] ?? ''} type={key==='image'?'url':'text'} maxLength={key==='description'?2000:600} onChange={e=>changeRows(rows.map((item,i)=>i===index?{...item,[key]:e.target.value}:item))}/></label>)}</div>
          <div className="actions"><button type="button" className="button secondary" disabled={!index} onClick={()=>reorder(index,-1)}>Move up</button><button type="button" className="button secondary" disabled={index===rows.length-1} onClick={()=>reorder(index,1)}>Move down</button><button type="button" className="button secondary" onClick={()=>changeRows(rows.filter((_,i)=>i!==index))}>Remove</button></div></fieldset>)}
          <button type="button" className="button secondary" onClick={()=>changeRows([...rows,{title:'',description:''}])}>Add entry</button></>}
      <label className="checkbox"><input type="checkbox" checked={content.trialEnabled ?? false} onChange={e=>setContent({...content,trialEnabled:e.target.checked})}/> Accept free trial requests on the website</label>
      <label>Save as<select name="visibility"><option value="draft">Draft</option><option value="published">Published</option></select></label>
      <p>Publish only club-approved details and photographs. Obtain member consent before posting testimonials or transformations.</p>
    </ActionForm>
  </Panel>
}
type Admission = {id:string;name:string;email:string;phone:string;joining_date:string;method:string;quoted_amount:number;status:string;invitation_id:string|null;plan_id:string;companion_name?:string;companion_email?:string;companion_phone?:string;companion_invitation_id?:string}
type Enquiry = {id:string;name:string;email:string|null;phone:string|null;topic:string;message:string;status:string;follow_up?:string}
export function ClubInbox({gym,demo,kind,reload,plans}: {gym:Gym;demo:boolean;kind:'admissions'|'enquiries';reload:()=>Promise<void>;plans:{id:string;name:string}[]}) {
  const {db,rpc}=useWorkspaceBackend()
  const [rows,setRows]=useState<(Admission|Enquiry)[]|null>(null)
  const [error,setError]=useState('')
  const table=kind==='admissions'?'club_admissions':'club_enquiries'
  const [status,setStatus]=useState('all')
  const [confirmation,setConfirmation]=useState('')
  async function refresh() {
    const {data,error}=await db!.from(table).select('*').eq('gym_id',gym.id).order('created_at',{ascending:false})
    if(error) throw error
    setRows(data as (Admission|Enquiry)[])
  }
  useEffect(()=>{
    if(!db) return
    let live=true
    db.from(table).select('*').eq('gym_id',gym.id).order('created_at',{ascending:false}).then(({data,error})=>{
      if(!live) return
      if(error) setError(message(error))
      else setRows(data as (Admission|Enquiry)[])
    })
    return ()=>{live=false}
  },[table,db,gym.id])
  const shown=rows?.filter(row=>status==='all'||row.status===status)
  const confirmed=rows?.find((row):row is Admission=>row.id===confirmation && 'joining_date' in row && row.status==='approved')
  return <><Panel title={kind==='admissions'?'Online membership applications':'Website enquiries'}>
    {demo && kind==='enquiries' && <ActionForm label="Register demo visitor" success="Fictional enquiry recorded." submit={async v=>{
      await demoRequest('visitor',{name:field(v,'name'),email:field(v,'email'),topic:field(v,'topic'),notes:field(v,'notes')})
      await refresh()
    }}><label>Visitor name<input name="name" required minLength={2} maxLength={100}/></label>
      <label>Fictional email<input name="email" type="email" defaultValue="visitor@example.test" required maxLength={254}/></label>
      <label>Type<select name="topic"><option value="visit">Walk-in visit</option><option value="trial">Trial enquiry</option></select></label>
      <label>Notes<textarea name="notes" minLength={10} maxLength={2000} required/></label></ActionForm>}
    {error && <p className="notice error" role="alert">{error}</p>}
    {!rows && !error && <SkeletonGrid/>}
    {rows && <label>Status<select value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option>{(kind==='admissions'?['pending','approved','declined']:['new','followed_up']).map(s=><option key={s}>{s}</option>)}</select></label>}
    {shown?.length===0 && <p>No {kind} match this status.</p>}
    {shown?.map(row=><article key={row.id} className="nested"><h3>{row.name}</h3><p>{row.email || row.phone} · {row.status.replaceAll('_',' ')}</p>
      {'joining_date' in row ? <>
        <p>{plans.find(p=>p.id===row.plan_id)?.name} · {row.joining_date} · {row.method.toUpperCase()} at reception · {money(row.quoted_amount)}</p><p>{row.phone}</p>
        {row.companion_name && <p>Second participant · {row.companion_name} · {row.companion_email} · {row.companion_phone}</p>}
        <small>Application reference {row.id}</small>
        {row.status==='pending' && <ActionForm label="Record decision" submit={async f=>{await rpc('review_club_admission',{g:gym.id,application:row.id,approve:field(f,'decision')==='approve'});await refresh();await reload()}}>
          <label>Decision<select name="decision" required defaultValue=""><option value="">Select a decision</option><option value="approve">Approve and create membership</option><option value="decline">Decline application</option></select></label>
          <label className="checkbox"><input type="checkbox" required/> Confirm review for {row.name}</label></ActionForm>}
        {row.invitation_id && (demo?<p>Activation was simulated. No email was sent.</p>:<label>Share the activation link privately with {row.email}<input readOnly value={`${location.origin}/join/${gym.slug}?code=${row.invitation_id}`} onFocus={e=>e.target.select()}/></label>)}
        {!demo && row.companion_invitation_id && <label>Share the second activation link privately with {row.companion_email}<input readOnly value={`${location.origin}/join/${gym.slug}?code=${row.companion_invitation_id}`} onFocus={e=>e.target.select()}/></label>}
        {row.status==='approved' && <button className="button secondary back-button" onClick={()=>setConfirmation(row.id)}>View membership confirmation</button>}
      </> : <><p>{row.topic}</p><p className="preserve-lines">{row.message}</p>
        <ActionForm label="Save follow-up" submit={async values=>{const {error}=await db!.from('club_enquiries').update({status:field(values,'status'),follow_up:field(values,'date')||null}).eq('gym_id',gym.id).eq('id',row.id);if(error) throw error;await refresh()}}>
          <label>Follow-up date<input name="date" type="date" defaultValue={row.follow_up}/></label><label>Status<select name="status" defaultValue={row.status}><option value="new">New</option><option value="followed_up">Followed up</option></select></label>
        </ActionForm></>}
    </article>)}
  </Panel>{confirmed && <section className="panel receipt"><h2>Membership application confirmed</h2><p>{gym.name}</p><p>{confirmed.name} · {plans.find(plan=>plan.id===confirmed.plan_id)?.name}</p><p>Application reference <code>{confirmed.id}</code></p><p>Requested joining date {confirmed.joining_date} · Quoted membership fee {money(confirmed.quoted_amount)}</p><p>Reception issues a separate payment receipt after fee collection.</p><div className="actions"><button className="button primary" onClick={()=>window.print()}>Print or save as PDF</button><button className="button secondary" onClick={()=>setConfirmation('')}>Close</button></div></section>}</>
}

type CampaignRow = {id:string;title:string;description:string;image:string|null;regular_price:number|null;offer_price:number|null;starts:string;ends:string;plan_id:string|null;terms:string;coupon:string;active:boolean;homepage:boolean}
export function DemoOffers({gym}: {gym:Gym}) {
  const {db}=useWorkspaceBackend()
  const [rows,setRows]=useState<Pick<CampaignRow,'id'|'title'|'description'|'offer_price'|'ends'|'terms'>[]|null>(null)
  const [error,setError]=useState('')
  useEffect(()=>{
    let live=true
    db?.from('club_campaigns').select('id,title,description,offer_price,ends,terms').eq('gym_id',gym.id).order('ends').then(result=>{
      if(!live) return
      if(result.error) setError(message(result.error))
      else setRows(result.data)
    })
    return ()=>{live=false}
  },[db,gym.id])
  return <Panel title="Membership offers">
    {error?<p className="notice error" role="alert">{error}</p>:!rows?<SkeletonGrid/>:rows.length?rows.map(row=><article key={row.id} className="nested">
      <h3>{row.title}</h3><p>{row.description}</p>{row.offer_price!=null&&<p>{money(row.offer_price)}</p>}
      <p>Available through {row.ends}</p>{row.terms&&<p>{row.terms}</p>}
    </article>):<p>No active demo offers.</p>}
  </Panel>
}
type PricingReference = {source:string;ended:string;details:Record<string,number|boolean>}
const referenceLabels:Record<string,string>={
  monthly_paise:'Monthly',quarterly_paise:'Quarterly',half_yearly_paise:'Half-yearly',yearly_paise:'Yearly',couple_yearly_paise:'Couple yearly',
  admission_fee_paise:'Admission fee',yearly_bag:'Free bag with yearly package',annual_reference_paise:'Annual reference',
  annual_promotional_paise:'Annual promotional',annual_couple_promotional_paise:'Annual couple promotional',
}
export function CampaignManagement({gym,plans}: {gym:Gym;demo:boolean;plans:{id:string;name:string}[]}) {
  const {db}=useWorkspaceBackend()
  const [rows,setRows]=useState<CampaignRow[]>([])
  const [references,setReferences]=useState<PricingReference[]>([])
  const [selection,setSelection]=useState('')
  const [error,setError]=useState('')
  useEffect(()=>{
    if(!db) return
    let live=true
    Promise.all([
      db.from('club_campaigns').select('*').eq('gym_id',gym.id).order('starts',{ascending:false}),
      db.from('club_pricing_references').select('source,ended,details').eq('gym_id',gym.id).order('ended',{ascending:false}),
    ]).then(([campaigns,archive])=>{
      if(!live) return
      if(campaigns.error || archive.error) setError(message(campaigns.error || archive.error))
      else {setRows(campaigns.data as CampaignRow[]);setReferences(archive.data as PricingReference[])}
    })
    return ()=>{live=false}
  },[db,gym.id])
  if(error) return <p className="notice error" role="alert">{error}</p>
  const picked=rows.find(r=>r.id===selection)
  const today=localDay(gym.timezone)
  return <div className="dashboard-grid"><div><Panel title="Membership campaigns">
    <button className="button secondary" onClick={()=>setSelection('')}>New offer</button>
    {rows.length ? rows.map(r=><div className="listing" key={r.id}><span>{r.title}<small>{r.starts} – {r.ends} · {r.ends<today?'Expired':!r.active?'Draft':r.starts>today?'Scheduled':'Active'}</small></span><button className="button secondary" onClick={()=>setSelection(r.id)}>Edit</button></div>) : <p>No campaigns have been created.</p>}
  </Panel>{references.length>0 && <Panel title="Expired pricing references">{references.map(reference=><article className="nested" key={reference.source}><h3>{reference.source}</h3><p>Ended {reference.ended}</p>{Object.entries(reference.details).map(([key,value])=><p className="listing" key={key}>{referenceLabels[key] || key}<b>{typeof value==='number'?money(value):value?'Included':'Excluded'}</b></p>)}</article>)}</Panel>}</div>
  <Panel title={picked?'Edit offer':'Create offer'}><ActionForm key={selection} label="Save offer" submit={async v=>{
    const regular=field(v,'regular'), discount=field(v,'discount'), image=field(v,'image')
    if(image&&!publicUrl(image)) throw new Error('Use a public HTTPS image URL.')
    const record={gym_id:gym.id,title:field(v,'title'),description:field(v,'description'),image:image||null,
      regular_price:regular?paise(regular):null,offer_price:discount?paise(discount):null,starts:field(v,'starts'),ends:field(v,'ends'),
      terms:field(v,'terms'),coupon:field(v,'coupon'),plan_id:field(v,'plan')||null,active:v.has('active'),homepage:v.has('homepage')}
    const table=db!.from('club_campaigns')
    const {data,error}=await (picked?table.update(record).eq('gym_id',gym.id).eq('id',picked.id):table.insert(record)).select().single()
    if(error) throw error
    const saved=data as CampaignRow
    setRows(previous=>picked?previous.map(row=>row.id===picked.id?saved:row):[saved,...previous])
    setSelection(saved.id)
  }}>
    <label>Offer title<input name="title" required minLength={2} maxLength={120} defaultValue={picked?.title}/></label>
    <label>Description<textarea name="description" required minLength={4} maxLength={1200} defaultValue={picked?.description}/></label>
    <label>Promotional image URL<input name="image" type="url" defaultValue={picked?.image??''}/></label>
    <div className="club-edit-fields"><label>Original price (₹)<input name="regular" type="number" min={0} step=".01" defaultValue={picked?.regular_price==null?'':picked.regular_price/100}/></label><label>Offer price (₹)<input name="discount" type="number" min={0} step=".01" defaultValue={picked?.offer_price==null?'':picked.offer_price/100}/></label>
    <label>Starts<input name="starts" type="date" required defaultValue={picked?.starts??today}/></label><label>Ends<input name="ends" type="date" required defaultValue={picked?.ends??today}/></label></div>
    <label>Applicable membership plan<select name="plan" defaultValue={picked?.plan_id??''}><option value="">Enquiry campaign</option>{plans.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
    <label>Coupon or reference code<input name="coupon" maxLength={40} defaultValue={picked?.coupon}/></label><label>Terms<textarea name="terms" maxLength={1200} defaultValue={picked?.terms}/></label>
    <label className="checkbox"><input name="active" type="checkbox" defaultChecked={picked?.active}/> Active</label>
    <label className="checkbox"><input name="homepage" type="checkbox" defaultChecked={picked?.homepage}/> Show on homepage</label>
    <p>A linked campaign’s join button uses the published plan price. Configure the plan’s dated promotional price to match the advertised amount.</p>
  </ActionForm></Panel></div>
}
