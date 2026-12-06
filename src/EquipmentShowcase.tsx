import { lazy, Suspense, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Move3d, Sparkles } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { EquipmentModelType } from './Gym3D'
import type { Entry } from './Club'

const LazyEquipmentCanvas = lazy(() =>
  import('./Gym3D').then(m => ({ default: m.EquipmentCanvas })),
)

type InstrumentItem = {
  id: string
  name: string
  category: string
  description: string
  muscles: string[]
  benefits: string[]
  model: EquipmentModelType
  image?: string
}

const CORE_INSTRUMENTS: InstrumentItem[] = [
  {
    id: 'dumbbells',
    name: 'Knurled Free-Weight Dumbbells',
    category: 'Free Weights',
    description:
      'Balanced cast-iron and rubber-encased dumbbells built for progressive overload, unilateral stability, and controlled hypertrophy across every rep range.',
    muscles: ['Chest', 'Shoulders', 'Arms', 'Upper Back'],
    benefits: [
      'Fixes left-to-right strength imbalances',
      'Allows natural joint path through pressing and rowing',
      'Supports drop sets and compound supersets',
    ],
    model: 'dumbbell',
  },
  {
    id: 'barbells',
    name: 'Olympic Barbells & Calibrated Plates',
    category: 'Free Weights',
    description:
      'Machined steel barbells with smooth sleeve rotation and precision plates for foundational compound lifts: squats, deadlifts, presses, and rows.',
    muscles: ['Full Body', 'Posterior Chain', 'Quads', 'Core'],
    benefits: [
      'Maximum mechanical tension for foundational strength',
      'Measurable week-by-week load progression',
      'Builds total-body bracing and athletic power',
    ],
    model: 'barbell',
  },
  {
    id: 'racks',
    name: 'Heavy-Duty Squat & Power Racks',
    category: 'Strength',
    description:
      'Industrial steel uprights with adjustable J-cups, spotter safety arms, and integrated pull-up stations for confident heavy lifting.',
    muscles: ['Quads', 'Glutes', 'Back', 'Core'],
    benefits: [
      'Safe solo progression with adjustable spotter arms',
      'Multi-height setup for squats, rack pulls, and overhead presses',
      'Integrated overhead rig for pull-ups and core work',
    ],
    model: 'rack',
  },
  {
    id: 'cables',
    name: 'Dual Adjustable Cable Stations',
    category: 'Strength',
    description:
      'Smooth-tracking dual pulley towers engineered for constant tension across flyes, rows, face pulls, triceps extensions, and rotational core drills.',
    muscles: ['Back', 'Chest', 'Rear Delts', 'Core'],
    benefits: [
      'Constant resistance throughout the full range of motion',
      'Infinite height adjustments for targeted isolation',
      'Joint-friendly accessory work and warm-up activation',
    ],
    model: 'cable',
  },
  {
    id: 'treadmills',
    name: 'Commercial Performance Treadmills',
    category: 'Cardio',
    description:
      'Shock-absorbing running decks with incline calibration for steady-state endurance, interval sprints, and active recovery sessions.',
    muscles: ['Cardiovascular', 'Calves', 'Hamstrings', 'Stamina'],
    benefits: [
      'Controlled pace and incline progression for fat loss',
      'Low-impact cushioned deck for daily conditioning',
      'Warm-up and Zone 2 aerobic base building',
    ],
    model: 'treadmill',
  },
  {
    id: 'kettlebells',
    name: 'Cast-Iron Kettlebells',
    category: 'Free Weights',
    description:
      'Wide-handle competition-style kettlebells for explosive hip hinges, Turkish get-ups, carries, and high-output conditioning circuits.',
    muscles: ['Hips', 'Glutes', 'Grip', 'Core'],
    benefits: [
      'Develops explosive hip drive and conditioning',
      'Challenges grip strength and core anti-rotation',
      'Compact functional circuits for athletic endurance',
    ],
    model: 'kettlebell',
  },
]

function inferModel(text: string): EquipmentModelType {
  const lower = text.toLowerCase()
  if (lower.includes('barbell') || lower.includes('bench') || lower.includes('plate')) return 'barbell'
  if (lower.includes('rack') || lower.includes('squat') || lower.includes('cage')) return 'rack'
  if (lower.includes('cable') || lower.includes('pulley') || lower.includes('lat')) return 'cable'
  if (lower.includes('treadmill') || lower.includes('cardio') || lower.includes('run')) return 'treadmill'
  if (lower.includes('kettlebell') || lower.includes('turf') || lower.includes('functional')) return 'kettlebell'
  return 'dumbbell'
}

function inferMuscles(text: string): string[] {
  const lower = text.toLowerCase()
  if (lower.includes('cardio') || lower.includes('treadmill')) return ['Cardiovascular', 'Stamina', 'Lower Body']
  if (lower.includes('rack') || lower.includes('squat')) return ['Quads', 'Glutes', 'Back', 'Core']
  if (lower.includes('cable') || lower.includes('pulley')) return ['Back', 'Shoulders', 'Arms', 'Core']
  if (lower.includes('barbell')) return ['Full Body', 'Posterior Chain', 'Strength']
  return ['Strength', 'Hypertrophy', 'Stability']
}

export function EquipmentShowcase({ facilities }: { facilities?: Entry[] }) {
  const reduced = useReducedMotion()

  const items: InstrumentItem[] = useMemo(() => {
    if (facilities && facilities.length > 0) {
      return facilities.map((entry, idx) => ({
        id: `facility-${idx}-${entry.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        name: entry.title,
        category: entry.category?.trim() || 'Gym Floor',
        description: entry.description,
        muscles: inferMuscles(`${entry.title} ${entry.category ?? ''} ${entry.description}`),
        benefits: [
          'Available on the main training floor',
          'Coach guidance available for proper form and progression',
          'Integrated into structured workout programmes',
        ],
        model: inferModel(`${entry.title} ${entry.category ?? ''}`),
        image: entry.image,
      }))
    }
    return CORE_INSTRUMENTS
  }, [facilities])

  const categories = useMemo(
    () => ['All', ...new Set(items.map(item => item.category))],
    [items],
  )

  const [category, setCategory] = useState('All')
  const [index, setIndex] = useState(0)

  const filtered = useMemo(
    () => (category === 'All' ? items : items.filter(item => item.category === category)),
    [items, category],
  )

  const safeIndex = filtered.length ? index % filtered.length : 0
  const current = filtered[safeIndex] ?? items[0]

  const step = (delta: number) => {
    if (!filtered.length) return
    setIndex(prev => (prev + delta + filtered.length) % filtered.length)
  }

  return (
    <section id="equipment" className="club-equipment-section" aria-labelledby="equipment-heading">
      <div className="club-wrap">
        <div className="club-section-head">
          <div>
            <span className="eyebrow">02 / Training Floor</span>
            <h2 id="equipment-heading">
              Equipment as
              <span>Instrument.</span>
            </h2>
          </div>
          <div className="club-equipment-cats" role="tablist" aria-label="Equipment categories">
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`club-cat-pill ${category === cat ? 'is-active' : ''}`}
                onClick={() => {
                  setCategory(cat)
                  setIndex(0)
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="club-equipment-stage">
          <div className="club-equipment-viewer">
            <div className="club-equipment-spotlight" key={current.id + '-glow'} />
            <div className="club-equipment-hud">
              <span>
                {String(safeIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
              </span>
              {!current.image && (
                <span className="club-drag-hint">
                  <Move3d size={14} aria-hidden="true" /> Drag to rotate 3D
                </span>
              )}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="club-equipment-model-wrap"
                initial={reduced ? false : { opacity: 0, scale: 0.94, rotateY: -12 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                exit={reduced ? undefined : { opacity: 0, scale: 0.96, rotateY: 12 }}
                transition={{ duration: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                {current.image ? (
                  <img
                    src={current.image}
                    alt={current.name}
                    className="club-equipment-photo"
                    loading="lazy"
                  />
                ) : (
                  <Suspense
                    fallback={
                      <div className="gym3d-loading" role="status">
                        Loading 3D instrument…
                      </div>
                    }
                  >
                    <LazyEquipmentCanvas
                      model={current.model}
                      interactive
                      label={`Interactive 3D model of ${current.name}`}
                    />
                  </Suspense>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="club-equipment-controls">
              <button
                type="button"
                className="icon-button"
                aria-label="Previous equipment"
                onClick={() => step(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="Next equipment"
                onClick={() => step(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id + '-details'}
              className="club-equipment-info"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : 0.28 }}
            >
              <span className="club-equip-category">
                <Sparkles size={13} aria-hidden="true" /> {current.category}
              </span>
              <h3>{current.name}</h3>
              <p className="club-equip-desc">{current.description}</p>

              <div className="club-equip-meta-block">
                <small>Primary muscle focus</small>
                <div className="club-muscle-tags">
                  {current.muscles.map(m => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>

              <div className="club-equip-meta-block">
                <small>Training benefits</small>
                <ul className="club-equip-benefits">
                  {current.benefits.map(b => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="actions">
                <Link
                  className="button primary"
                  to={`/contact?topic=training&subject=${encodeURIComponent(current.name)}`}
                >
                  Train with this <ArrowRight size={16} />
                </Link>
                <Link className="button secondary" to="/facilities">
                  View all facilities
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
