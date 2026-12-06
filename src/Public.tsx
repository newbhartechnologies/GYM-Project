import { CheckCircle2, Info, X, AlertCircle } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { message } from './model'

type ToastKind = 'success' | 'error' | 'info'
type ToastItem = { id: string; text: string; kind: ToastKind }
const toastListeners = new Set<(item: ToastItem) => void>()

export function pushToast(text: string, kind: ToastKind = 'success') {
  if (!text.trim()) return
  const item: ToastItem = { id: crypto.randomUUID(), text, kind }
  toastListeners.forEach(fn => fn(item))
}

export function ToastViewport() {
  const [items, setItems] = useState<ToastItem[]>([])
  useEffect(() => {
    const onToast = (item: ToastItem) => {
      setItems(prev => [...prev.slice(-3), item])
      window.setTimeout(() => {
        setItems(prev => prev.filter(entry => entry.id !== item.id))
      }, 4200)
    }
    toastListeners.add(onToast)
    return () => { toastListeners.delete(onToast) }
  }, [])
  if (!items.length) return null
  return <div className="toast-stack" role="region" aria-label="Notifications" aria-live="polite">
    {items.map(item => {
      const Icon = item.kind === 'error' ? AlertCircle : item.kind === 'info' ? Info : CheckCircle2
      return <div key={item.id} className={`toast toast-${item.kind}`} role="status">
        <Icon size={18} aria-hidden="true"/>
        <span>{item.text}</span>
        <button type="button" className="toast-close" aria-label="Dismiss notification" onClick={() => setItems(prev => prev.filter(entry => entry.id !== item.id))}><X size={15}/></button>
      </div>
    })}
  </div>
}

export function SkeletonGrid() {
  return <div className="skeleton-wrap" role="status" aria-label="Loading workspace">
    <div className="metric-grid">{[0,1,2,3].map(i => <div key={i} className="panel skeleton-card"><div className="skeleton-line short"/><div className="skeleton-line tall"/></div>)}</div>
    <div className="dashboard-grid">{[0,1].map(i => <div key={i} className="panel skeleton-panel"><div className="skeleton-line short"/><div className="skeleton-line"/><div className="skeleton-line"/></div>)}</div>
  </div>
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="panel"><h2>{title}</h2>{children}</section>
}
export function ActionForm({ children, submit, label = 'Save changes', success = 'Saved successfully.' }: {
  children: ReactNode; submit: (data: FormData) => Promise<unknown>; label?: string; success?: string
}) {
  const [status, setStatus] = useState({ pending: false, error: '', success: '' })
  async function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    setStatus({ pending: true, error: '', success: '' })
    try {
      await submit(values)
      setStatus({ pending: false, error: '', success })
      if (success) pushToast(success, 'success')
    } catch (error) {
      const errMsg = message(error)
      setStatus({ pending: false, error: errMsg, success: '' })
      pushToast(errMsg, 'error')
    }
  }
  return <form className="form" onSubmit={handle}>{children}
    {status.error && <p className="notice error" role="alert">{status.error}</p>}
    {status.success && <p className="notice success" role="status">{status.success}</p>}
    <button className="button primary" disabled={status.pending}>{status.pending ? 'Working…' : label}</button>
  </form>
}
