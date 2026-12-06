import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
export const db = url && key ? createClient(url, key) : null
export type Role = 'owner' | 'manager' | 'reception' | 'trainer' | 'member' | 'super-admin'
export type Gym = { id: string; name: string; slug: string; timezone: string; rest_days?: number[]; reminder_days?: number; renewal_offsets?:number[]; renewal_whatsapp_template?:string; block_expired_attendance?:boolean }
export type Access = { gym_id: string; role: Role; gyms: Gym }
export type Member = { id: string; name: string; phone: string; status: string; schedule: number[]; trainer_id?: string; user_id?: string; leaderboard?: boolean; renewal_reminders?: boolean; created_at?: string }
export type Plan = { id: string; name: string; days: number; price: number; active: boolean; public_description?: string; public_visible?: boolean; admission_fee?: number; promotional_price?: number|null; offer_starts?: string|null; offer_ends?: string|null; participants?: number }
export type Term = { id: string; member_id: string; plan_id: string; starts: string; ends: string; amount: number; created_at?:string|null }
export type Payment = { id: string; member_id: string; membership_id: string; amount: number; method: string; created_at: string; transaction_reference?:string|null }
export type Refund = {id:string; member_id:string; membership_id:string; payment_id:string; amount:number; reason:string; created_at:string}
export type Visit = { id: string; member_id: string; attendance_date: string; source: string; branch_id?: string }
export type Exercise = { name: string; sets?: string; reps?: string; weight?: string; duration?: string; rest?: string; instructions?: string; difficulty?: string; media?: string }
export type Item = { id: string; title?: string; kind?: string; content?: string; description?: string; amount?: number; category?: string; message?: string; created_at?: string; starts?: string; ends?: string; reason?: string; milestone?: number; member_id?: string; workout_day?: number|null; exercise_items?: Exercise[]; reminder_term_id?:string; cancelled_at?:string|null }
export type Stats = { current_streak: number; longest_streak: number; total: number; recorded?: boolean; streak_increase?: number; error?: string }
export type Reward = { id: string; title: string; description: string; milestone: number; active: boolean }
export type Redemption = { id: string; reward_id: string; member_id: string; fulfilled_at: string | null }
export type Data = {
  members: Member[]; plans: Plan[]; memberships: Term[]; payments: Payment[]; attendance: Visit[];
  branches: { id: string; name: string; address?: string; phone?: string; opens?:string|null; closes?:string|null }[]; expenses: Item[]; gym_holidays: Item[];
  coaching_plans: Item[]; notifications: Item[]; member_achievements: Item[];
  gym_users: { user_id: string; role: Role; suspended_at?: string|null }[];
  rewards: Reward[]; reward_redemptions: Redemption[];
  training_sessions: { id: string; member_id: string; trainer_id:string; starts_at:string; duration_minutes:number; status:string; note:string }[];
  workout_completions: { id:string; member_id:string; plan_id:string; completed_on:string }[];
  audit_logs: { id:string; actor:string; subject:string; action:string; created_at:string; prior?:unknown; updated?:unknown }[];
  payment_refunds: Refund[];
  renewal_requests: {id:string; member_id:string; plan_id:string; status:string}[];
  notification_reads: {id:string;notification_id:string}[];
  membership_renewal_transactions: {id:string;member_id:string;previous_term:string|null;renewed_term:string;payment_id:string|null;discount:number;paid:number;outstanding:number;method:string|null;transaction_reference:string|null;notes:string;actor:string;renewed_at:string}[];
}
export const empty: Data = {
  members: [], plans: [], memberships: [], payments: [], attendance: [], branches: [],
  expenses: [], gym_holidays: [], coaching_plans: [], notifications: [], member_achievements: [], gym_users: [], rewards: [], reward_redemptions: [],
  training_sessions: [], workout_completions: [], audit_logs: [], payment_refunds: [], renewal_requests: [], notification_reads: [], membership_renewal_transactions: [],
}
export type StaffProfile = { gym_id: string; user_id: string; role: Role; name: string; specialty: string }
export type MemberFeedback = { id: string; gym_id: string; member_id: string; trainer_id?: string | null; rating: number; category: string; message: string; reply: string; created_at: string }
export const roles: Record<Role, string> = { owner: 'Gym Owner', manager:'Gym Manager', reception: 'Receptionist', trainer: 'Trainer', member: 'Member', 'super-admin': 'Super Admin' }
export const milestones = [[3, 'Transformation Starter'], [7, 'Consistency Champion'], [15, 'Fitness Warrior'], [30, 'Unstoppable'], [100, 'Transformation Legend'], [365, 'Elite Athlete']] as const
export const plans = [
  { name: 'Starter', price: '499', description: 'The essentials for independent gyms.', features: ['Up to 100 members', 'Memberships and fee collection', 'Attendance and streaks', 'Basic reporting'] },
  { name: 'Pro', price: '999', description: 'More ways to run and grow your gym.', features: ['Up to 300 members', 'Everything in Starter', 'Dynamic QR check-in', 'Trainer and member workspaces'] },
  { name: 'Business', price: '1,999', description: 'For teams with more room to grow.', features: ['Everything in Pro', 'Multi-branch plan', 'Custom gym branding', 'Advanced permissions'] },
]
export const money = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: amount % 100 ? 2 : 0 }).format(amount / 100)
export const localDay = (zone: string, date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date)
  const value = Object.fromEntries(parts.map(part => [part.type,part.value]))
  return `${value.year}-${value.month}-${value.day}`
}
export const shiftDay = (day: string, offset: number) => new Date(Date.parse(day + 'T00:00:00Z') + offset * 86400000).toISOString().slice(0,10)
export const balance = (term: Term, payments: Payment[], refunds: Refund[]) => term.amount - payments.filter(p => p.membership_id === term.id).reduce((sum, p) => sum + p.amount, 0) + refunds.filter(r=>r.membership_id===term.id).reduce((sum,r)=>sum+r.amount,0)
export const initials = (name: string) => name.split(' ').slice(0, 2).map(part => part[0]).join('').toUpperCase()
export const field = (values: FormData, name: string) => String(values.get(name) ?? '').trim()
export function paise(value: string) {
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(value)) throw new Error('Enter a valid rupee amount with up to two decimal places.')
  const [whole, fraction = ''] = value.split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}
export function message(error: unknown) {
  return typeof error === 'object' && error !== null && 'message' in error ? String(error.message) : 'Something went wrong. Please try again.'
}
export async function rpc<T>(name: string, args: Record<string, unknown> = {}): Promise<T> {
  if (!db) throw new Error('Connect a Supabase project to use the live workspace.')
  const result = await db.rpc(name, args)
  if (result.error) throw result.error
  return result.data as T
}
export async function loadGym(gymId: string,client = db): Promise<Data> {
  if (!client) return empty
  const entries = await Promise.all(Object.keys(empty).map(async table => {
    const rows: unknown[] = []
    const source = table === 'plans' ? 'membership_plans' : table
    const sortKey = table === 'gym_users' ? 'user_id' : 'id'
    const size = 200
    for (let start = 0; ; start += size) {
      const { data, error } = await client.from(source).select('*').eq('gym_id', gymId).order(sortKey).range(start,start+size-1)
      if (error) throw error
      rows.push(...data)
      if (data.length < size) return [table, rows]
    }
  }))
  return Object.fromEntries(entries) as Data
}

export const demoGyms: Gym[] = [
  { id: 'demo-iron', slug: 'iron-district', name: 'Iron District Fitness', timezone: 'Asia/Kolkata' },
  { id: 'demo-pulse', slug: 'pulse-club', name: 'Pulse Strength Club', timezone: 'Asia/Kolkata' },
]
export function downloadReport(file:string,rows:(string|number)[][]) {
  const csv=rows.map(row=>row.map(value=>{
    const raw=String(value)
    const safe=typeof value==='string'&&/^[\s]*[=+@-]|^[\t\r\n]/.test(raw)?"'"+raw:raw
    return '"'+safe.replaceAll('"','""')+'"'
  }).join(',')).join('\r\n')
  const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}))
  const link=document.createElement('a')
  link.href=url
  link.download=file
  link.click()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}
