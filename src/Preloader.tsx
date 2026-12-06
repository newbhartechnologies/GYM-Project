import { useEffect, useState } from 'react'
import { Dumbbell } from 'lucide-react'
import { brand } from './brand'

export function Preloader({ active }: { active: boolean }) {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (!active) return 'done'
    if (typeof window === 'undefined') return 'done'
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done'
    if (sessionStorage.getItem('tfg-intro-seen') === '1') return 'done'
    return 'visible'
  })

  useEffect(() => {
    if (phase !== 'visible') return
    sessionStorage.setItem('tfg-intro-seen', '1')
    const exitTimer = window.setTimeout(() => setPhase('exiting'), 780)
    const doneTimer = window.setTimeout(() => setPhase('done'), 1220)
    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [phase])

  if (phase === 'done') return null

  return (
    <div
      className={`club-preloader ${phase === 'exiting' ? 'is-exiting' : ''}`}
      aria-hidden="true"
    >
      <div className="club-preloader-sheen" />
      <div className="club-preloader-core">
        <div className="club-preloader-mark">
          <span className="club-preloader-emblem">
            <Dumbbell size={28} strokeWidth={1.8} />
          </span>
          <div className="club-preloader-brand">
            <strong>TRANSFORMATION</strong>
            <small>{brand.short} · Agarpara</small>
          </div>
        </div>
        <div className="club-preloader-track">
          <div className="club-preloader-bar" />
        </div>
      </div>
    </div>
  )
}
