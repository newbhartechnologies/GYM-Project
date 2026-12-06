import { useState } from 'react'
import { CalendarClock, Dumbbell, Plus, Star, Trash2 } from 'lucide-react'
import { ActionForm, Panel, pushToast } from './Public'
import { field, localDay, message, type Exercise } from './model'
import { useWorkspaceBackend } from './WorkspaceBackend'
import { publicUrl } from './Club'
import type { Context } from './Workspace'

const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const exerciseFields=[['name','Exercise name'],['sets','Sets'],['reps','Repetitions'],['weight','Weight'],['duration','Duration'],['rest','Rest interval'],['difficulty','Difficulty'],['instructions','Instructions'],['media','Demonstration HTTPS URL']] as const
const defaultLibrary: (Exercise & { category: string })[] = [
  { name: 'Goblet squat', category: 'Strength', sets: '3', reps: '10', rest: '90 seconds', difficulty: 'Beginner', instructions: 'Keep chest upright and drive knees out.' },
  { name: 'Barbell Bench Press', category: 'Strength', sets: '4', reps: '8', rest: '120 seconds', difficulty: 'Intermediate', instructions: 'Retract shoulder blades and touch mid-chest.' },
  { name: 'Romanian Deadlift', category: 'Strength', sets: '4', reps: '8', rest: '120 seconds', difficulty: 'Intermediate', instructions: 'Hinge at hips with a flat back and soft knees.' },
  { name: 'Dumbbell row', category: 'Strength', sets: '3', reps: '12', rest: '60 seconds', difficulty: 'Beginner', instructions: 'Pull elbow toward hip without twisting torso.' },
  { name: 'Overhead Dumbbell Press', category: 'Strength', sets: '3', reps: '10', rest: '90 seconds', difficulty: 'Intermediate', instructions: 'Brace core and press straight overhead.' },
  { name: 'Seated Cable Row', category: 'Strength', sets: '3', reps: '12', rest: '75 seconds', difficulty: 'Beginner', instructions: 'Squeeze shoulder blades together for one second.' },
  { name: 'Walking Lunges', category: 'Strength', sets: '3', reps: '12 each', rest: '75 seconds', difficulty: 'Beginner', instructions: 'Step long enough to keep front shin vertical.' },
  { name: 'Pull-Ups', category: 'Strength', sets: '3', reps: '8', rest: '90 seconds', difficulty: 'Intermediate', instructions: 'Lead with chest and control the lowering phase.' },
  { name: 'Kettlebell Swing', category: 'Conditioning', sets: '3', reps: '15', rest: '60 seconds', difficulty: 'Intermediate', instructions: 'Snap hips explosively; arms stay relaxed.' },
  { name: 'Incline Treadmill Walk', category: 'Conditioning', sets: '1', duration: '15 min', rest: 'None', difficulty: 'Beginner', instructions: 'Maintain brisk nasal-breathing pace at 6% incline.' },
  { name: 'Plank Hold', category: 'Core', sets: '3', duration: '45 seconds', rest: '45 seconds', difficulty: 'Beginner', instructions: 'Keep glutes and ribs braced in one line.' },
  { name: 'Face Pulls', category: 'Mobility', sets: '3', reps: '15', rest: '60 seconds', difficulty: 'Beginner', instructions: 'Pull rope toward forehead with high elbows.' },
]

export function Coaching({ data, demo, memberId, role, gym, reload, staffProfiles, feedback }: Context) {
  const {db,rpc}=useWorkspaceBackend()
  const [kind,setKind]=useState('workout')
  const [exerciseRows,setExerciseRows]=useState<{id:string; values?:Exercise}[]>([])
  const [edit,setEdit]=useState('')
  const [libQuery,setLibQuery]=useState('')
  const plans=data.coaching_plans.filter(p=>role!=='member'||p.member_id===memberId)
  const writable=['owner','trainer'].includes(role)
  const editing=plans.find(plan=>plan.id===edit)
  const libraryMap=new Map<string, Exercise & { category?: string }>()
  for (const item of defaultLibrary) libraryMap.set(item.name, item)
  for (const item of data.coaching_plans.flatMap(p=>p.exercise_items??[])) {
    if (!libraryMap.has(item.name)) libraryMap.set(item.name, item)
  }
  const library=[...libraryMap.values()]
  const filteredLibrary=library.filter(item=>!libQuery.trim()||item.name.toLowerCase().includes(libQuery.trim().toLowerCase())||(item.category??'').toLowerCase().includes(libQuery.trim().toLowerCase()))
  const today=localDay(gym.timezone)
  const weekday=new Date(today+'T00:00:00Z').getUTCDay()
  const formatter=new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:gym.timezone})
  const timeOnly=new Intl.DateTimeFormat('en-IN',{timeStyle:'short',timeZone:gym.timezone})
  const sessions=[...data.training_sessions].filter(s=>role!=='member'||s.member_id===memberId).sort((a,b)=>a.starts_at.localeCompare(b.starts_at))
  const todayTimetable=sessions.filter(s=>localDay(gym.timezone,new Date(s.starts_at))===today)
  const members=data.members.filter(m=>m.status==='active')
  const currentMember=data.members.find(m=>m.id===memberId)
  const assignedTrainer=staffProfiles.find(s=>s.user_id===currentMember?.trainer_id)
  const visibleFeedback=feedback.filter(f=>role!=='member'||f.member_id===memberId)
  const memberSelect=(assigned=false,selected='')=><label>Member<select name="member" required defaultValue={selected}><option value="">Select a member</option>{members.filter(m=>!assigned||m.trainer_id).map(m=><option value={m.id} key={m.id}>{m.name}</option>)}</select></label>
  return <>{role==='member' && currentMember?.trainer_id && <div className="notice">Assigned trainer: <b>{assignedTrainer ? `${assignedTrainer.name} (${assignedTrainer.specialty})` : 'Assigned coach'}</b></div>}
    {writable && <Panel title="Daily training timetable">
      {todayTimetable.length ? todayTimetable.map(s=><div key={s.id} className="timetable-row">
        <div><span className="eyebrow"><CalendarClock size={14}/> {timeOnly.format(new Date(s.starts_at))} · {s.duration_minutes} min</span>
          <h3>{data.members.find(m=>m.id===s.member_id)?.name ?? 'Member'}</h3>
          <p>{s.note || 'Personal training session'}</p>
        </div>
        <span className={`status ${s.status==='completed'?'active':s.status==='cancelled'?'suspended':''}`}>{s.status}</span>
      </div>) : <p>No sessions scheduled for today.</p>}
    </Panel>}
    <div className="dashboard-grid"><Panel title="Assigned plans and progress">{plans.length ? plans.map(p=>{
    const completed=data.workout_completions.some(c=>c.plan_id===p.id && c.completed_on===today)
    const available=p.workout_day==null || p.workout_day===weekday
    return <article className="nested" key={p.id}><small>{p.kind} · {data.members.find(m=>m.id===p.member_id)?.name}{p.workout_day!=null?' · '+days[p.workout_day]:''}</small><h3>{p.title}</h3><p className="preserve-lines">{p.content}</p>
      {p.exercise_items?.map((exercise,index)=><div key={index} className="nested"><b>{exercise.name}</b><dl className="club-program-details">{exerciseFields.filter(([key])=>key!=='name'&&key!=='media'&&exercise[key]).map(([key,label])=><div key={key}><dt>{label}</dt><dd>{exercise[key]}</dd></div>)}</dl>{publicUrl(exercise.media)&&<a className="text-link" href={publicUrl(exercise.media)} rel="noreferrer">Exercise demonstration</a>}</div>)}
      {demo && writable && <div className="actions"><button className="button secondary" onClick={()=>{setEdit(p.id);setKind(p.kind??'workout');setExerciseRows((p.exercise_items??[]).map(values=>({id:crypto.randomUUID(),values})))}}>Edit coaching plan</button>
        <button className="button secondary" aria-label={`Delete plan ${p.title}`} onClick={async()=>{
          const {error}=await db!.from('coaching_plans').delete().eq('gym_id',gym.id).eq('id',p.id)
          if(error){pushToast(message(error),'error');return}
          if(edit===p.id){setEdit('');setExerciseRows([])}
          pushToast(`Removed ${p.title}.`,'info');await reload()
        }}><Trash2 size={15}/> Delete</button></div>}
      {role==='member' && p.kind==='workout' && (completed?<p className="notice success">Completed today</p>:available?<ActionForm label="Mark workout complete" success="Workout marked complete!" submit={async()=>{await rpc('complete_workout',{g:gym.id,plan:p.id});await reload()}}><></></ActionForm>:<p>Scheduled for {days[p.workout_day!]}</p>)}
    </article>} ) : <p>No plans or progress entries yet.</p>}</Panel>
    {writable && <Panel title={editing?'Edit coaching plan':'Build a coaching plan'}>{editing && <button className="button secondary" onClick={()=>{setEdit('');setKind('workout');setExerciseRows([])}}>New plan</button>}<ActionForm key={edit} label="Save coaching entry" submit={async v=>{
      const day=field(v,'day')
      const items=kind==='workout'?exerciseRows.map(({id})=>Object.fromEntries(exerciseFields.map(([key])=>[key,field(v,id+'-'+key)])) as Exercise):[]
      if(items.some(item=>item.media&&!publicUrl(item.media))) throw new Error('Use a public HTTPS demonstration URL.')
      const table=db!.from('coaching_plans')
      const values={gym_id:gym.id,member_id:field(v,'member'),kind,title:field(v,'title'),content:field(v,'content'),workout_day:kind==='workout'&&day!==''?Number(day):null,exercise_items:items}
      const {error}=await (editing?table.update(values).eq('gym_id',gym.id).eq('id',editing.id):table.insert(values))
      if(error) throw error
      await reload()
    }}>{memberSelect(false,editing?.member_id)}<label>Category<select value={kind} onChange={e=>setKind(e.target.value)}><option value="workout">Workout</option><option value="diet">Diet guidance</option><option value="progress">Progress note</option></select></label>
    <label>Title<input name="title" defaultValue={editing?.title} required minLength={2} maxLength={100}/></label><label>{kind==='diet'?'Meal schedule and non-medical guidance':'Plan or notes'}<textarea name="content" defaultValue={editing?.content} required maxLength={5000}/></label>
    {kind==='workout' && <><label>Workout day<select name="day" defaultValue={editing?.workout_day??''}><option value="">Any day</option>{days.map((day,index)=><option key={day} value={index}>{day}</option>)}</select></label>
      {demo && library.length>0 && <label>Exercise library<select value="" disabled={exerciseRows.length>=30} onChange={e=>{const values=library.find(item=>item.name===e.target.value);if(values)setExerciseRows(rows=>[...rows,{id:crypto.randomUUID(),values}])}}><option value="">Add from library</option>{library.map(item=><option key={item.name}>{item.name}</option>)}</select></label>}
      {exerciseRows.map(({id,values},index)=><fieldset key={id}><legend>Exercise {index+1}</legend><div className="club-edit-fields">{exerciseFields.map(([key,label])=><label key={key}>{label}<input name={id+'-'+key} defaultValue={values?.[key]} required={key==='name'} maxLength={key==='name'?120:500} type={key==='media'?'url':'text'}/></label>)}</div><button type="button" className="button secondary back-button" onClick={()=>setExerciseRows(rows=>rows.filter(row=>row.id!==id))}>Remove exercise</button></fieldset>)}
      <button className="button secondary" type="button" disabled={exerciseRows.length>=30} onClick={()=>setExerciseRows(rows=>[...rows,{id:crypto.randomUUID()}])}>Add exercise</button></>}
    </ActionForm></Panel>}</div>
    {demo && writable && <Panel title="Exercise library"><p>Browse curated exercises and insert them directly into your workout builder.</p>
      <label>Filter exercises<input placeholder="Search by exercise or category (e.g. Strength, Core)…" value={libQuery} onChange={e=>setLibQuery(e.target.value)}/></label>
      <div className="library-grid">{filteredLibrary.map(item=><article key={item.name} className="library-item">
        <div><small>{item.category ?? 'Custom'} · {item.difficulty ?? 'All levels'}</small><b><Dumbbell size={14} aria-hidden="true"/> {item.name}</b><small>{[item.sets&&`${item.sets} sets`,item.reps&&`${item.reps} reps`,item.duration,item.rest&&`Rest ${item.rest}`].filter(Boolean).join(' · ')}</small></div>
        <button type="button" className="button secondary" disabled={exerciseRows.length>=30} onClick={()=>{setKind('workout');setExerciseRows(rows=>[...rows,{id:crypto.randomUUID(),values:item}]);pushToast(`Added ${item.name} to workout builder.`,'info')}}><Plus size={14}/> Add to workout</button>
      </article>)}</div>
    </Panel>}
    <div className="dashboard-grid"><Panel title="Personal training sessions">{sessions.length?sessions.map(s=><article key={s.id} className="nested"><h3>{formatter.format(new Date(s.starts_at))}</h3><p>{data.members.find(m=>m.id===s.member_id)?.name} · {s.duration_minutes} min · {s.status}</p>{s.note&&<p>{s.note}</p>}
      {writable&&s.status==='scheduled'&&<ActionForm label="Update session" submit={async v=>{await rpc('set_training_status',{g:gym.id,booking:s.id,next_status:field(v,'status')});await reload()}}><label>Action<select name="status"><option value="cancelled">Cancel session</option><option value="completed">Mark completed</option></select></label></ActionForm>}
    </article>):<p>No personal training sessions scheduled.</p>}</Panel>
    {writable&&<Panel title="Schedule personal training"><ActionForm label="Schedule session" submit={async v=>{await rpc('schedule_training_local',{g:gym.id,m:field(v,'member'),start_local:field(v,'starts'),duration:Number(field(v,'duration')),notes:field(v,'notes')});await reload()}}>
      {memberSelect(true)}<label>Starts ({gym.timezone})<input name="starts" type="datetime-local" required/></label><label>Duration in minutes<input name="duration" type="number" min={15} max={180} defaultValue={60} required/></label><label>Session notes<textarea name="notes" maxLength={500}/></label>
    </ActionForm></Panel>}</div>
    {demo && <div className="dashboard-grid"><Panel title="Member feedback">{visibleFeedback.length ? visibleFeedback.map(item=><article key={item.id} className="nested">
      <div className="actions"><small>{item.category} · {data.members.find(m=>m.id===item.member_id)?.name ?? 'Member'}</small><span className="star-rating"><Star size={14}/> {item.rating}/5</span></div>
      <p>{item.message}</p>
      {item.reply ? <p className="notice">Coach reply: {item.reply}</p> : writable && <ActionForm label="Send reply" success="Feedback reply saved." submit={async v=>{
        const {error}=await db!.from('demo_member_feedback').update({reply:field(v,'reply')}).eq('gym_id',gym.id).eq('id',item.id)
        if(error) throw error
        await reload()
      }}><label>Reply to member<input name="reply" required minLength={2} maxLength={500} placeholder="Write coaching feedback…"/></label></ActionForm>}
    </article>) : <p>No member feedback recorded yet.</p>}</Panel>
    {role==='member' && memberId && <Panel title="Share coaching feedback"><ActionForm label="Submit feedback" success="Feedback shared with your coach." submit={async v=>{
      const {error}=await db!.from('demo_member_feedback').insert({gym_id:gym.id,member_id:memberId,trainer_id:currentMember?.trainer_id??null,category:field(v,'category'),rating:Number(field(v,'rating')),message:field(v,'message')})
      if(error) throw error
      await reload()
    }}><label>Topic<select name="category"><option value="workout">Workout plan</option><option value="session">Training session</option><option value="diet">Diet guidance</option><option value="facility">Facility</option></select></label>
      <label>Rating<select name="rating" defaultValue="5"><option value="5">5 - Excellent</option><option value="4">4 - Good</option><option value="3">3 - Okay</option><option value="2">2 - Needs work</option><option value="1">1 - Poor</option></select></label>
      <label>Message<textarea name="message" required minLength={4} maxLength={1000} placeholder="Share how your workouts or sessions felt…"/></label>
    </ActionForm></Panel>}</div>}</>
}
