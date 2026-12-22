import { createContext, lazy, Suspense, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Camera, Check, Dumbbell, Flame, MapPin, Menu, MessageCircle, Pause, Phone, Play, QrCode, X } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { ActionForm, Panel } from './Public'
import { db, field, message, money, rpc } from './model'
import { brand, whatsappLink } from './brand'
import { InstallButton } from './InstallButton'
import { Preloader } from './Preloader'
import { EquipmentShowcase } from './EquipmentShowcase'

const LazyHeroEquipment = lazy(() =>
  import('./Gym3D').then(m => ({ default: m.EquipmentCanvas })),
)

export const collections = {
  facilities: 'Facilities', training: 'Training programs', trainers: 'Trainers', gallery: 'Gym gallery',
  transformations: 'Member transformations', testimonials: 'Member testimonials', offers: 'Active offers',
} as const
export type Collection = keyof typeof collections
export type Entry = { title: string; description: string; image?: string; category?: string; approach?: string; experience?: string; commitment?: string; trainer?: string }
export type Content = Partial<Record<Collection, Entry[]>> & {
  headline?: string; heroDescription?: string; heroImage?: string; heroVideo?: string; logo?: string; about?: string;
  address?: string; phone?: string; whatsapp?: string; hours?: string; map?: string; instagram?: string; facebook?: string;
  announcement?: string; seoDescription?: string; ogImage?: string; terms?: string;
  businessName?: string; personalTraining?: string; beginnerGuide?: string; mapEmbed?: string;
  trialEnabled?: boolean;
}
type ClubPlan = { id: string; name: string; days: number; price: number; regular: number; admission: number; participants: number; description: string }
type Campaign = { id: string; title: string; description: string; image?: string; regular?: number; discount?: number; endsAt: string; homepage: boolean; plan?: string; terms?: string; coupon?: string }
type Website = { content: Content; plans: ClubPlan[]; campaigns: Campaign[]; today?: string }
const defaultWebsite: Website = { content: {}, plans: [], campaigns: [] }
const club = createContext<{ site: Website; loading: boolean; error: string }>({ site: defaultWebsite, loading: false, error: '' })
const headline = 'Built by discipline.\nForged by strength.'
const intro = 'Build strength, improve your fitness and become your strongest self at Transformation Fitness & Gym, Agarpara.'
const about = 'Transformation Fitness & Gym is dedicated to helping individuals build strength, improve fitness and develop sustainable training habits. Whether you are beginning your fitness journey or working toward advanced goals, our training environment is designed to support your progress.'
const values = ['Build strength', 'Eat clean', 'Stay consistent', 'Stay focused', 'Be confident']
const nav = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Facilities', '/facilities'],
  ['Training Programs', '/training'],
  ['Personal Training', '/personal-training'],
  ['Membership', '/membership'],
  ['Gallery', '/gallery'],
  ['Offers', '/offers'],
  ['Contact', '/contact'],
]
const marqueePhrases = ['BUILT DIFFERENT', 'TRAIN HARDER', 'GET STRONGER', 'NO EXCUSES', 'BREAK YOUR LIMITS']

export function publicUrl(value?: string) {
  try {
    const url = new URL(value ?? '')
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : undefined
  } catch { return undefined }
}

export function ClubMark({ logo, name = brand.name }: { logo?: string; name?: string }) {
  const image = publicUrl(logo)
  return (
    <Link className="club-mark" to="/" aria-label={name + ' home'}>
      {image ? <img src={image} alt="" width={150} height={48} /> : (
        <>
          <b className="club-mark-emblem"><Dumbbell size={21} strokeWidth={2} /></b>
          <span>{name === brand.name ? <><strong>TRANSFORMATION</strong><br />FITNESS &amp; GYM</> : name}</span>
        </>
      )}
    </Link>
  )
}

function CursorGlow() {
  const reduced = useReducedMotion()
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({ x: -400, y: -400, visible: false })

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('input, textarea, select, form')) {
        setPos(prev => prev.visible ? { ...prev, visible: false } : prev)
        return
      }
      setPos({ x: e.clientX, y: e.clientY, visible: true })
    }
    const onLeave = () => setPos(prev => ({ ...prev, visible: false }))
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [reduced])

  if (reduced || !pos.visible) return null
  return (
    <div
      className="club-cursor-glow"
      aria-hidden="true"
      style={{ transform: `translate3d(${pos.x - 190}px, ${pos.y - 190}px, 0)` }}
    />
  )
}

export function ClubShell({ children }: { children: ReactNode }) {
  const [site, setSite] = useState(defaultWebsite)
  const [loading, setLoading] = useState(Boolean(db))
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { pathname, hash } = useLocation()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 })

  const close = (restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) menuButton.current?.focus()
  }

  useEffect(() => {
    if (!db) return
    let live = true
    rpc<Website | null>('get_transformation_website')
      .then(data => { if (live && data) setSite(data) }, err => { if (live) setError(message(err)) })
      .finally(() => { if (live) setLoading(false) })
    return () => { live = false }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const title = pathname === '/'
      ? brand.title
      : `${(pathname.split('/')[1] || '').replace(/(^|-)\w/g, ch => ch.replace('-', ' ').toUpperCase())} | ${site.content.businessName || brand.name}`
    document.title = title
    const meta = (key: string, value: string) => {
      const attr = key.startsWith('og:') ? 'property' : 'name'
      const element = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`) ?? document.head.appendChild(document.createElement('meta'))
      element.setAttribute(attr, key)
      element.content = value
    }
    const description = site.content.seoDescription || brand.description
    meta('description', description)
    meta('og:title', title)
    meta('og:description', description)
    const image = publicUrl(site.content.ogImage || site.content.heroImage)
    meta('og:image', image || new URL('/transformation-social.png', process.env.NEXT_PUBLIC_APP_URL || location.origin).href)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel=canonical]') ?? document.head.appendChild(document.createElement('link'))
    canonical.rel = 'canonical'
    canonical.href = new URL(pathname, process.env.NEXT_PUBLIC_APP_URL || location.origin).href
    const structured = document.querySelector<HTMLScriptElement>('#club-local-business') ?? document.head.appendChild(document.createElement('script'))
    structured.id = 'club-local-business'
    structured.type = 'application/ld+json'
    structured.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ExerciseGym',
      name: site.content.businessName || brand.name,
      url: new URL(canonical.href).origin,
      address: site.content.address || brand.address,
      telephone: site.content.phone || brand.phone,
      sameAs: [publicUrl(site.content.instagram) || brand.instagram],
      image,
    })
  }, [pathname, site.content])

  useEffect(() => {
    if (['#explore', '#consultation', '#enquiry', '#equipment'].includes(hash)) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  const c = site.content
  return (
    <club.Provider value={{ site, loading, error }}>
      <div className="club-site">
        <Preloader active={pathname === '/'} />
        <div className="club-grain" aria-hidden="true" />
        <CursorGlow />
        <a href="#club-main" className="club-skip">Skip to content</a>

        <header
          className={`club-header ${scrolled || pathname !== '/' || open ? 'solid' : ''}`}
          onKeyDown={e => { if (e.key === 'Escape' && open) close(true) }}
        >
          <motion.div className="club-scroll-line" style={{ scaleX }} aria-hidden="true" />
          <div className="club-wrap club-nav-row">
            <ClubMark logo={c.logo} name={c.businessName} />
            <button
              ref={menuButton}
              className="club-menu icon-button"
              aria-label={open ? 'Close navigation' : 'Open navigation'}
              aria-expanded={open}
              aria-controls="club-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
            <nav id="club-navigation" className={open ? 'open' : ''} aria-label="Main navigation">
              {nav.map(([label, href]) => (
                <NavLink end key={href} to={href} onClick={() => close()}>
                  <span>{label}</span>
                </NavLink>
              ))}
              <Link className="club-mobile-login" to="/demo" onClick={() => close()}>Explore Demo</Link>
              <Link className="club-mobile-login" to="/login" onClick={() => close()}>Member Login</Link>
            </nav>
            <div className="club-nav-actions">
              <Link className="club-nav-link" to="/demo">Explore Demo</Link>
              <Link className="club-nav-link" to="/login">Member Login</Link>
              <Link className="button primary club-nav-cta" to="/join">Join Now <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </header>

        {c.announcement && <div className="club-announcement">{c.announcement}</div>}
        <main id="club-main" tabIndex={-1} className={pathname === '/' ? 'club-home' : 'club-inner'}>
          {children}
        </main>

        <footer className="club-footer-shell">
          <div className="club-wrap club-footer">
            <div className="club-footer-brand">
              <ClubMark logo={c.logo} name={c.businessName} />
              <p className="club-footer-tagline">{brand.tagline}</p>
              <p>{c.address || brand.address}</p>
              <p><a href={'tel:' + (c.phone?.replace(/[^+\d]/g, '') || brand.tel)}>{c.phone || brand.phone}</a></p>
              {c.hours && <p className="preserve-lines">{c.hours}</p>}
            </div>

            <div className="club-footer-cols">
              <div className="club-footer-col">
                <small>Navigate</small>
                <Link to="/about">About Us</Link>
                <Link to="/facilities">Facilities</Link>
                <Link to="/training">Training Programs</Link>
                <Link to="/personal-training">Personal Training</Link>
                <Link to="/gallery">Gallery</Link>
              </div>
              <div className="club-footer-col">
                <small>Membership</small>
                <Link to="/membership">Membership</Link>
                <Link to="/offers">Offers</Link>
                <Link to="/join">Apply Online</Link>
                <Link to="/demo">Interactive Demo</Link>
                <Link to="/contact">Contact</Link>
              </div>
              <div className="club-footer-col">
                <small>Connect &amp; Legal</small>
                <a href={publicUrl(c.instagram) || brand.instagram}>Instagram</a>
                {publicUrl(c.facebook) && <a href={publicUrl(c.facebook)}>Facebook</a>}
                {whatsappLink(c.whatsapp) && <a href={whatsappLink(c.whatsapp)}>WhatsApp</a>}
                <Link to="/privacy">Privacy</Link>
                <Link to="/terms">Terms</Link>
              </div>
            </div>

            <div className="club-footer-meta">
              <small>Designed &amp; Developed by Newbhar Technologies.</small>
              <InstallButton />
            </div>
          </div>
          <div className="club-footer-watermark" aria-hidden="true">
            <span>TRANSFORMATION</span>
          </div>
        </footer>

        <div className="club-float">
          {whatsappLink(c.whatsapp) && (
            <a className="button primary" href={whatsappLink(c.whatsapp)} aria-label="Enquire on WhatsApp">
              <MessageCircle size={19} /><span>WhatsApp</span>
            </a>
          )}
          {pathname !== '/join' && (
            <Link className="club-sticky-join button primary" to="/join" onClick={() => close()}>
              Join Now <ArrowUpRight size={17} />
            </Link>
          )}
        </div>
      </div>
    </club.Provider>
  )
}

function Section({ eyebrow, title, indexLabel, children }: { eyebrow?: string; title: string; indexLabel?: string; children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <motion.section
      className="club-wrap club-section"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {(eyebrow || indexLabel) && (
        <span className="eyebrow">
          {indexLabel ? `${indexLabel} / ` : ''}{eyebrow}
        </span>
      )}
      <h2>{title}</h2>
      {children}
    </motion.section>
  )
}

function TypographyMarquee() {
  return (
    <div className="club-marquee" aria-hidden="true">
      <div className="club-marquee-track">
        {[0, 1].map(copy => (
          <div className="club-marquee-group" key={copy}>
            {marqueePhrases.map(phrase => (
              <span key={copy + phrase} className="club-marquee-item">
                {phrase} <i className="club-marquee-sep">✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function ClubHome() {
  const { site: { content: c, plans } } = useContext(club)
  const reduced = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const [heroScroll, setHeroScroll] = useState(0)

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  useEffect(() => {
    return scrollYProgress.on('change', latest => setHeroScroll(latest))
  }, [scrollYProgress])

  const video = publicUrl(c.heroVideo)
  const image = publicUrl(c.heroImage)
  const hasMedia = Boolean(video || image)

  const statItems = [
    c.training?.length ? [String(c.training.length).padStart(2, '0'), 'Coaching Programmes'] : ['01', 'Agarpara Flagship Club'],
    c.facilities?.length ? [String(c.facilities.length).padStart(2, '0'), 'Equipment & Zones'] : ['06', 'Core Equipment Zones'],
    c.trainers?.length ? [String(c.trainers.length).padStart(2, '0'), 'Dedicated Trainers'] : ['365', 'Daily Streak Tracking'],
    plans.length ? [String(plans.length).padStart(2, '0'), 'Published Memberships'] : ['100%', 'Coach-Guided Onboarding'],
  ]

  return (
    <>
      <section className="club-hero" ref={heroRef}>
        <motion.div className="club-hero-bg-layer" style={reduced ? undefined : { y: bgY }}>
          {(image || !video) && <img className="club-hero-media" src={image || '/gym.webp'} alt="" fetchPriority="high" />}
          {video && <HeroVideo src={video} />}
        </motion.div>
        <div className="club-hero-spotlight" aria-hidden="true" />
        {!hasMedia && <small className="club-photo-credit">Illustrative fitness photography</small>}

        <div className="club-wrap club-hero-stage">
          <motion.div
            className="club-hero-headline-wrap"
            style={reduced ? undefined : { y: titleY }}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="club-hero-top-meta">
              <span className="eyebrow">Your transformation starts here</span>
              <span className="club-hero-loc"><MapPin size={13} aria-hidden="true" /> Elias Road · Agarpara</span>
            </div>

            <div className="club-hero-3d-composition">
              <h1>
                {(c.headline || headline).split('\n').map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </h1>
              <div className="club-hero-3d-layer" aria-hidden="true">
                <Suspense fallback={null}>
                  <LazyHeroEquipment model="dumbbell" scrollProgress={heroScroll} />
                </Suspense>
              </div>
            </div>
          </motion.div>

          <div className="club-hero-grid">
            <motion.div
              className="club-hero-text"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.1 }}
            >
              <p>{c.heroDescription || intro}</p>
              <div className="actions">
                <Link className="button primary club-magnetic-btn" to="/join">
                  Join Now <ArrowUpRight size={18} />
                </Link>
                <a className="button secondary" href="#explore">
                  Explore Our Gym <ArrowDown className="club-scroll-arrow" size={17} />
                </a>
              </div>
              <div className="club-hero-links">
                <Link className="text-link" to="/login">Member Login <ArrowRight size={16} /></Link>
                <Link className="text-link" to="/demo">Try Live Demo <ArrowRight size={16} /></Link>
                {c.trialEnabled && <Link className="text-link" to="/contact?topic=trial#enquiry">Book Free Trial <ArrowRight size={16} /></Link>}
              </div>
            </motion.div>
          </div>
        </div>

        <a className="club-hero-scroll-cue" href="#equipment" aria-label="Scroll to equipment showcase">
          <span>Scroll</span>
          <span className="club-scroll-track"><i /></span>
        </a>
      </section>

      <TypographyMarquee />

      <section className="club-stats-band" aria-label="Club highlights and figures">
        <div className="club-wrap club-stats-grid">
          {statItems.map(([num, label], i) => (
            <motion.div
              className="club-stat-cell"
              key={label}
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : i * 0.07 }}
            >
              <strong>{num}</strong>
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <EquipmentShowcase facilities={c.facilities} />

      <section id="explore" className="club-wrap club-explore club-section">
        <div className="club-explore-editorial">
          <span className="eyebrow">03 / Agarpara · Kolkata</span>
          <h2>More than a gym. A place to transform.</h2>
          <p>{c.about || about}</p>
          <div className="club-values">
            {values.map(value => <span key={value}>{value}</span>)}
          </div>
          <div className="club-directory">
            {[
              ['01', 'About the gym', '/about'],
              ['02', 'Facilities & floor', '/facilities'],
              ['03', 'Training programs', '/training'],
              ['04', 'Personal training', '/personal-training'],
              ['05', 'Gym gallery', '/gallery'],
            ].map(([num, label, href]) => (
              <Link key={href} to={href}>
                <span className="club-dir-label"><em>{num}</em> {label}</span>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>
        </div>
        <div className="club-explore-media">
          <img src={image || '/gym.webp'} alt="Transformation Fitness & Gym training floor" loading="lazy" />
          <div className="club-explore-caption">
            <span>{c.businessName || brand.name}</span>
            <small>{c.address || brand.address}</small>
          </div>
        </div>
      </section>

      {(['facilities', 'training', 'trainers'] as const)
        .filter(key => (c[key]?.length ?? 0) > 0)
        .map((key, idx) => (
          <Section key={key} indexLabel={`0${idx + 4}`} eyebrow={key === 'trainers' ? 'Coaching team' : 'Club directory'} title={collections[key]}>
            <ClubCollection kind={key} preview />
          </Section>
        ))}

      <section className="club-wrap club-section" aria-labelledby="membership-heading">
        <span className="eyebrow">04 / Membership</span>
        <h2 id="membership-heading">Choose your level.</h2>
        <MembershipCards />
      </section>

      <ClubOffers preview />

      <BeginnerGuide />

      <section className="club-member-promo">
        <div className="club-wrap">
          <div>
            <span className="eyebrow">06 / The member experience</span>
            <h2>Show up. Stay consistent. Get stronger.</h2>
            <p>Scan in at reception, see your attendance streak, unlock achievements and keep your training plans close.</p>
            <div className="actions">
              <Link className="button primary" to="/login">Member Login <ArrowRight size={17} /></Link>
              <Link className="button secondary" to="/demo">Explore Demo <ArrowUpRight size={16} /></Link>
            </div>
          </div>
          <div className="club-streak">
            <div className="club-streak-head">
              <Flame className="streak-flame" size={34} />
              <div>
                <strong>Attendance streaks</strong>
                <small>Consistent training habits</small>
              </div>
            </div>
            <div className="club-streak-week" aria-hidden="true">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={i} className={i < 6 ? 'hit' : ''}>{d}</span>
              ))}
            </div>
            <div className="club-streak-meta">
              <span><QrCode size={18} /> QR check-in</span>
              <span><Dumbbell size={18} /> Workouts and progress</span>
            </div>
          </div>
        </div>
      </section>

      {(['gallery', 'transformations', 'testimonials'] as const)
        .filter(key => (c[key]?.length ?? 0) > 0)
        .map(key => (
          <Section key={key} eyebrow="Verified club showcase" title={collections[key]}>
            <ClubCollection kind={key} preview />
          </Section>
        ))}

      <Section indexLabel="07" eyebrow="Answers" title="Frequently asked questions">
        <details>
          <summary>How do I join the gym?</summary>
          <p>Choose a published membership plan to apply online, or contact reception for current plans and prices.</p>
        </details>
        <details>
          <summary>Can I visit before joining?</summary>
          <p>Request a visit and wait for reception to confirm your preferred date.</p>
          <Link className="text-link" to="/contact?topic=visit#enquiry">Request a gym visit</Link>
        </details>
        <details>
          <summary>How does member check-in work?</summary>
          <p>Scan the current QR at reception in the member app, or show your member ID QR to staff. The system verifies one attendance per gym-local day.</p>
        </details>
      </Section>

      <Section indexLabel="08" eyebrow="Screening tool" title="BMI calculator">
        <Calculator />
      </Section>

      <section className="club-final-cta" aria-labelledby="final-cta-heading">
        <div className="club-final-spotlight" aria-hidden="true" />
        <div className="club-wrap club-final-inner">
          <span className="eyebrow">Ready to begin?</span>
          <h2 id="final-cta-heading">
            Your limits
            <span>end here.</span>
          </h2>
          <p>{brand.address} · {brand.phone}</p>
          <div className="actions">
            <Link className="button primary" to="/join">Join Now <ArrowUpRight size={18} /></Link>
            <Link className="button secondary" to="/contact">Contact Reception <ArrowRight size={16} /></Link>
            {whatsappLink(c.whatsapp) && (
              <a className="button secondary" href={whatsappLink(c.whatsapp)}>
                WhatsApp <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </section>

      <Section indexLabel="09" eyebrow="Location & enquiries" title="Visit Transformation Fitness & Gym">
        <ClubContact />
      </Section>
    </>
  )
}

function HeroVideo({ src }: { src: string }) {
  const media = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [allowed, setAllowed] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const video = media.current
    if (!video) return
    let visible = false
    const sync = () => {
      if (allowed && visible && !document.hidden) void video.play().catch(() => undefined)
      else video.pause()
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(video)
    document.addEventListener('visibilitychange', sync)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync); video.pause() }
  }, [allowed, src])

  return (
    <>
      <video
        ref={media}
        className="club-hero-media"
        muted
        loop
        playsInline
        preload="none"
        src={src}
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="club-video-toggle icon-button"
        aria-label={playing ? 'Pause background video' : 'Play background video'}
        onClick={() => {
          if (playing) { setAllowed(false); media.current?.pause() }
          else { setAllowed(true); void media.current?.play().catch(() => undefined) }
        }}
      >
        {playing ? <Pause size={18} /> : <Play size={18} />}
      </button>
    </>
  )
}

export function ClubPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="club-wrap club-section club-page">
      <span className="eyebrow">Transformation Fitness &amp; Gym</span>
      <h1>{title}</h1>
      {children}
    </div>
  )
}

export function ClubAbout() {
  const { site: { content } } = useContext(club)
  return (
    <ClubPage title="More than a gym. A place to transform.">
      <p>{content.about || about}</p>
      <div className="club-values">{values.map(value => <span key={value}>{value}</span>)}</div>
      <Link className="button primary" to="/contact?topic=visit">Book a gym visit <ArrowUpRight size={16} /></Link>
    </ClubPage>
  )
}

export function ClubCollection({ kind, preview = false }: { kind: Collection; preview?: boolean }) {
  const { site: { content }, loading, error } = useContext(club)
  const [filter, setFilter] = useState('')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)
  const rows = Array.isArray(content[kind]) ? content[kind]! : []
  const categories = [...new Set(rows.map(row => row.category).filter(Boolean))]
  const shown = rows.filter(row => !filter || row.category === filter).slice(0, preview ? 6 : undefined)
  const galleryWithImages = shown.filter(item => publicUrl(item.image))
  const selected = selectedIndex !== null ? galleryWithImages[selectedIndex] ?? null : null

  if (!rows.length) {
    return (
      <p role={error ? 'alert' : undefined}>
        {error ? 'Club information is temporarily unavailable.' : loading ? 'Loading club information…' : `${collections[kind]} updates will appear here when published.`}
      </p>
    )
  }

  const moveLightbox = (delta: number) => {
    if (!galleryWithImages.length || selectedIndex === null) return
    setSelectedIndex((selectedIndex + delta + galleryWithImages.length) % galleryWithImages.length)
  }

  return (
    <>
      {kind === 'gallery' && !preview && categories.length > 0 && (
        <label className="club-filter">
          Category
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="">All categories</option>
            {categories.map(cat => <option key={cat}>{cat}</option>)}
          </select>
        </label>
      )}
      <div className={`club-cards ${kind === 'gallery' ? 'club-gallery' : ''} ${kind === 'trainers' ? 'club-trainers' : ''}`}>
        {shown.map((entry, i) => {
          const imgUrl = publicUrl(entry.image)
          const galleryPos = imgUrl ? galleryWithImages.indexOf(entry) : -1
          return (
            <article className={`panel club-card ${kind === 'trainers' ? 'club-trainer-card' : ''}`} key={entry.title + i}>
              {imgUrl && (kind === 'gallery' ? (
                <button
                  className="club-image-button"
                  aria-label={`Open ${entry.title}`}
                  onClick={() => { setSelectedIndex(galleryPos); dialog.current?.showModal() }}
                >
                  <img src={imgUrl} alt={entry.title} loading="lazy" />
                  <Camera size={18} />
                </button>
              ) : (
                <div className="club-card-media">
                  <img src={imgUrl} alt={entry.title} loading="lazy" />
                </div>
              ))}
              <div>
                {entry.category && <small className="club-card-cat">{entry.category}</small>}
                <h3>{entry.title}</h3>
                <p className="preserve-lines">{entry.description}</p>
                {kind === 'training' && (
                  <dl className="club-program-details">
                    {([['Approach', entry.approach], ['Experience level', entry.experience], ['Expected commitment', entry.commitment], ['Trainer', entry.trainer]] as const)
                      .filter(([, value]) => value)
                      .map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
                  </dl>
                )}
                {['facilities', 'training', 'trainers'].includes(kind) && (
                  <Link className="text-link" to={`/contact?topic=training&subject=${encodeURIComponent(entry.title)}`}>
                    Enquire <ArrowRight size={15} />
                  </Link>
                )}
              </div>
            </article>
          )
        })}
      </div>
      <dialog
        ref={dialog}
        className="club-lightbox"
        onClose={() => setSelectedIndex(null)}
        onKeyDown={e => {
          if (e.key === 'ArrowRight') moveLightbox(1)
          else if (e.key === 'ArrowLeft') moveLightbox(-1)
        }}
        onTouchStart={e => { touchStartX.current = e.touches[0]?.clientX ?? null }}
        onTouchEnd={e => {
          const endX = e.changedTouches[0]?.clientX
          if (touchStartX.current !== null && endX !== undefined) {
            const diff = endX - touchStartX.current
            if (Math.abs(diff) > 45) moveLightbox(diff < 0 ? 1 : -1)
          }
          touchStartX.current = null
        }}
      >
        <form method="dialog" className="club-lightbox-bar">
          {selected && <span>{selected.title}</span>}
          <div className="actions">
            {galleryWithImages.length > 1 && (
              <>
                <button type="button" className="icon-button" aria-label="Previous image" onClick={() => moveLightbox(-1)}><ArrowLeft size={17} /></button>
                <button type="button" className="icon-button" aria-label="Next image" onClick={() => moveLightbox(1)}><ArrowRight size={17} /></button>
              </>
            )}
            <button className="icon-button" aria-label="Close image"><X /></button>
          </div>
        </form>
        {selected && <img src={publicUrl(selected.image)} alt={selected.title} />}
      </dialog>
    </>
  )
}

export function MembershipCards() {
  const { site: { plans }, loading, error } = useContext(club)
  if (!plans.length) {
    return (
      <div className="club-membership-callout">
        <p role={loading ? 'status' : undefined}>
          {error ? 'Membership plans are temporarily unavailable.' : loading ? 'Loading membership plans…' : 'Contact us for membership pricing'}
        </p>
        <Link className="button primary" to="/contact?topic=membership">Enquire about membership <ArrowRight size={16} /></Link>
      </div>
    )
  }
  const recommendedIndex = plans.length >= 3 ? 1 : plans.length === 2 ? 1 : 0
  return (
    <div className="club-cards">
      {plans.map((p, idx) => {
        const featured = plans.length > 1 && idx === recommendedIndex
        return (
          <article className={`panel club-plan ${featured ? 'is-recommended' : ''}`} key={p.id}>
            <div className="club-plan-head">
              <span className="eyebrow">{p.days} days · {p.participants === 2 ? 'Two participants' : 'One participant'}</span>
              {featured && <span className="club-plan-badge">Popular</span>}
            </div>
            <h3>{p.name}</h3>
            <strong>{money(p.price)}</strong>
            {p.price < p.regular + p.admission && <p><del>{money(p.regular + p.admission)}</del></p>}
            {p.admission > 0 && <p>Includes {money(p.admission)} admission fee</p>}
            <p className="preserve-lines">{p.description}</p>
            <div className="actions">
              <Link className="button primary" to={'/join?plan=' + p.id}>Join Now</Link>
              <Link className="button secondary" to="/contact?topic=membership">Enquire</Link>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export function ClubContact() {
  const { site: { content: c, today } } = useContext(club)
  const [search] = useSearchParams()
  const visit = search.get('topic') === 'visit'
  const trial = search.get('topic') === 'trial' && c.trialEnabled
  const phone = c.phone?.replace(/[^+\d]/g, '') || brand.tel
  const whatsapp = whatsappLink(c.whatsapp)
  const embed = publicUrl(c.mapEmbed)

  return (
    <div className="club-contact">
      <div className="club-details">
        <div className="club-details-head">
          <h3>{c.businessName || brand.name}</h3>
          <p>{c.address || brand.address}</p>
          {c.hours && <p className="preserve-lines">{c.hours}</p>}
          <p><a href={'tel:' + phone}><Phone size={16} />{c.phone || brand.phone}</a></p>
          <p><a href={publicUrl(c.instagram) || brand.instagram}>{c.instagram && c.instagram !== brand.instagram ? 'Instagram' : brand.instagramHandle} <ArrowUpRight size={15} /></a></p>
          <div className="actions">
            <a className="button secondary" href={'tel:' + phone}>Call Now</a>
            <a className="button secondary" href={publicUrl(c.map) || brand.directions}><MapPin size={16} /> Get Directions</a>
            <Link className="button secondary" to="/contact?topic=visit#enquiry">Book a gym visit</Link>
            {whatsapp && <a className="button secondary" href={whatsapp}>WhatsApp <ArrowUpRight size={15} /></a>}
          </div>
        </div>
        {embed && /^https:\/\/(www\.)?google\.com\/maps\/embed([/?]|$)/.test(embed) ? (
          <iframe className="club-map" title="Gym location" src={embed} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <div className="panel club-visit-card">
            <div className="club-visit-pin-row">
              <span className="club-visit-pin" aria-hidden="true"><MapPin size={18} /></span>
              <div>
                <small>Club Address &amp; Walk-ins</small>
                <strong>Elias Road · Agarpara</strong>
              </div>
            </div>
            <dl className="club-visit-meta">
              <div><dt>Location</dt><dd>{c.address || brand.address}</dd></div>
              <div><dt>Reception</dt><dd>{c.phone || brand.phone}</dd></div>
              <div><dt>Timings</dt><dd className="preserve-lines">{c.hours || 'Contact reception for current daily hours'}</dd></div>
            </dl>
            <a className="text-link" href={publicUrl(c.map) || brand.directions}>
              Open in Google Maps <ArrowUpRight size={15} />
            </a>
          </div>
        )}
      </div>
      <div id="enquiry" className="club-anchor">
        <Panel title={trial ? 'Book a free trial' : visit ? 'Book a gym visit' : 'Send an enquiry'}>
          <ActionForm
            key={search.get('topic')}
            label={trial ? 'Request free trial' : visit ? 'Request a visit' : 'Send enquiry'}
            success="Your enquiry has been received."
            submit={v => {
              const date = field(v, 'date')
              return rpc('submit_transformation_enquiry', {
                n: field(v, 'name'),
                e: field(v, 'email'),
                ph: field(v, 'phone'),
                topic: trial ? 'trial' : visit ? 'visit' : field(v, 'topic'),
                msg: (date ? 'Preferred visit date: ' + date + '\n' : '') + field(v, 'message'),
              })
            }}
          >
            <label>Name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Mobile number (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={30} /></label>
            {visit || trial ? (
              <label>Preferred visit date<input name="date" type="date" min={today} required /></label>
            ) : (
              <label>What can we help with?
                <select name="topic" defaultValue={search.get('topic') || 'contact'}>
                  <option value="contact">General enquiry</option>
                  <option value="visit">Gym visit</option>
                  <option value="training">Training</option>
                  <option value="membership">Membership</option>
                </select>
              </label>
            )}
            <label>Message<textarea name="message" required minLength={10} maxLength={visit ? 1900 : 2000} defaultValue={search.get('subject') ? 'I would like to enquire about ' + search.get('subject') + '.' : ''} /></label>
          </ActionForm>
        </Panel>
      </div>
    </div>
  )
}

export function BeginnerGuide({ standalone = false }: { standalone?: boolean }) {
  const { site: { content: c } } = useContext(club)
  const avoid = ['Lifting heavy weights from day one.', 'Following random workouts without a plan.', 'Relying on supplements unnecessarily.', 'Overtraining or skipping rest days.', 'Expecting immediate results.']
  const start = ['Start with basic exercises and correct form.', 'Follow a structured workout plan.', 'Include strength, mobility and cardio training as appropriate.', 'Maintain a balanced diet.', 'Get adequate sleep and recovery.', 'Stay consistent and focus on long-term progress.']
  const guide = (
    <>
      {c.beginnerGuide && <p className="preserve-lines">{c.beginnerGuide}</p>}
      <div className="club-guide">
        <Panel title="Avoid doing this"><ul>{avoid.map(item => <li key={item}><X size={18} />{item}</li>)}</ul></Panel>
        <Panel title="Do this instead"><ul>{start.map(item => <li key={item}><Check size={18} />{item}</li>)}</ul></Panel>
      </div>
      <Link className="button primary back-button" to="/personal-training#consultation">Get the right guidance <ArrowUpRight size={17} /></Link>
    </>
  )
  return standalone ? <ClubPage title="Start smart. Train right.">{guide}</ClubPage> : <Section indexLabel="05" eyebrow="Beginner’s fitness guide" title="Start smart. Train right.">{guide}</Section>
}

export function PersonalTraining() {
  const { site: { content: c } } = useContext(club)
  return (
    <ClubPage title="Your goals. Your plan. Your transformation.">
      <p>{c.personalTraining || 'Personal training can help you develop exercise technique, structure your workouts and track your progress.'}</p>
      <ul className="club-values">{['Individual attention', 'Structured workout plans', 'Technique guidance', 'Progress monitoring', 'Strength development', 'Training accountability'].map(item => <li key={item}>{item}</li>)}</ul>
      <div id="consultation" className="club-anchor">
        <Panel title="Book a personal training consultation">
          <ActionForm
            label="Request consultation"
            success="Your consultation request has been received."
            submit={v => {
              const msg = [['Fitness goal', 'goal'], ['Experience', 'experience'], ['Preferred time', 'time'], ['Additional message', 'message']].map(([label, key]) => label + ': ' + field(v, key)).join('\n')
              return rpc('submit_transformation_enquiry', { n: field(v, 'name'), e: null, ph: field(v, 'phone'), topic: 'training', msg })
            }}
          >
            <label>Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} /></label>
            <label>Mobile number<input name="phone" autoComplete="tel" type="tel" required minLength={7} maxLength={30} /></label>
            <label>Fitness goal<input name="goal" required maxLength={240} /></label>
            <label>Training experience
              <select name="experience">
                <option>New to training</option>
                <option>Some experience</option>
                <option>Experienced</option>
              </select>
            </label>
            <label>Preferred training time<input name="time" type="time" required /></label>
            <label>Additional message (optional)<textarea name="message" maxLength={1200} /></label>
          </ActionForm>
        </Panel>
      </div>
    </ClubPage>
  )
}

export function ClubOffers({ preview = false }: { preview?: boolean }) {
  const { site: { campaigns, content }, loading } = useContext(club)
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!campaigns.length) return
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [campaigns.length])
  const shown = campaigns.filter(c => (!preview || c.homepage) && Date.parse(c.endsAt) > now)
  const whatsapp = whatsappLink(content.whatsapp)
  const list = shown.length ? (
    <div className="club-cards">
      {shown.map(c => {
        const seconds = Math.max(0, Math.floor((Date.parse(c.endsAt) - now) / 1000))
        const savings = c.regular != null && c.discount != null ? c.regular - c.discount : 0
        return (
          <article key={c.id} className="panel club-card club-offer">
            {publicUrl(c.image) && <img src={publicUrl(c.image)} alt="" loading="lazy" />}
            <div>
              <span className="club-offer-badge">{savings > 0 ? 'Save ' + money(savings) : 'Special offer'}</span>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              {c.discount != null && (
                <p>
                  <strong>{money(c.discount)}</strong>{' '}
                  {c.regular != null && c.regular > c.discount && <del>{money(c.regular)}</del>}
                  {savings > 0 && c.regular ? <small> · {Math.round(savings / c.regular * 100)}% off</small> : null}
                </p>
              )}
              <p>Ends in <strong>{Math.floor(seconds / 86400)}d {Math.floor(seconds / 3600) % 24}h {Math.floor(seconds / 60) % 60}m {seconds % 60}s</strong></p>
              {c.coupon && <p>Quote <code>{c.coupon}</code> at reception.</p>}
              {c.terms && <p className="preserve-lines">{c.terms}</p>}
              <div className="actions">
                <Link className="button primary" to={c.plan ? '/join?plan=' + c.plan : '/contact?topic=membership'}>{c.plan ? 'Join Now' : 'Enquire'}</Link>
                {whatsapp && <a className="button secondary" href={whatsapp}>WhatsApp</a>}
              </div>
            </div>
          </article>
        )
      })}
    </div>
  ) : <p>{loading ? 'Loading offers…' : 'There are no active offers at the moment.'}</p>
  return preview ? (shown.length > 0 ? <Section eyebrow="Limited-time promotions" title="Current offers">{list}</Section> : null) : <ClubPage title="Current offers">{list}</ClubPage>
}

export function ClubJoin() {
  const { site, loading } = useContext(club)
  const [search] = useSearchParams()
  const [plan, setPlan] = useState(search.get('plan') || '')
  const [details, setDetails] = useState<Record<string, string>>({})
  const [step, setStep] = useState(0)
  const [reference, setReference] = useState('')
  const selected = site.plans.find(p => p.id === plan)
  if (loading) return <ClubPage title="Join Transformation Fitness & Gym"><p role="status">Loading membership plans…</p></ClubPage>
  return (
    <ClubPage title="Join Transformation Fitness & Gym">
      {reference ? (
        <div className="panel">
          <h2>Application received</h2>
          <p>Reception will review your application and confirm payment and account activation.</p>
          <p>Application reference <code>{reference}</code></p>
          <Link className="button secondary" to="/contact?topic=membership">Contact the club</Link>
        </div>
      ) : !site.plans.length ? (
        <MembershipCards />
      ) : (
        <Panel title={['Select a membership', 'Your details', 'Review your application'][step]}>
          <ActionForm
            key={step}
            label={step === 2 ? 'Submit application' : 'Continue'}
            success=""
            submit={async v => {
              if (step === 0) { if (!selected) throw new Error('Select a membership plan.'); setStep(1); return }
              if (step === 1) { setDetails(Object.fromEntries([...v].map(([k, value]) => [k, String(value).trim()]))); setStep(2); return }
              setReference(await rpc('submit_transformation_admission', {
                p: plan, n: details.name, e: details.email, ph: details.phone, j: details.date,
                method: field(v, 'method'), terms: v.has('terms'),
                second_name: details.second_name || null, second_email: details.second_email || null, second_phone: details.second_phone || null,
              }))
            }}
          >
            {step === 0 && (
              <label>Membership plan
                <select required value={plan} onChange={e => setPlan(e.target.value)}>
                  <option value="">Select plan</option>
                  {site.plans.map(p => <option key={p.id} value={p.id}>{p.name} · {p.days} days · {money(p.price)}</option>)}
                </select>
              </label>
            )}
            {step === 1 && (
              <>
                <label>Full name<input name="name" required minLength={2} maxLength={100} autoComplete="name" defaultValue={details.name} /></label>
                <label>Email<input name="email" type="email" required autoComplete="email" defaultValue={details.email} /></label>
                <label>Phone<input name="phone" type="tel" required minLength={7} maxLength={30} autoComplete="tel" defaultValue={details.phone} /></label>
                <label>Preferred joining date<input name="date" type="date" min={site.today} required defaultValue={details.date || site.today} /></label>
                {selected?.participants === 2 && (
                  <fieldset>
                    <legend>Second participant</legend>
                    <label>Full name<input name="second_name" required minLength={2} maxLength={100} defaultValue={details.second_name} /></label>
                    <label>Separate email address<input name="second_email" type="email" required defaultValue={details.second_email} /></label>
                    <label>Phone<input name="second_phone" type="tel" required minLength={7} maxLength={30} defaultValue={details.second_phone} /></label>
                  </fieldset>
                )}
              </>
            )}
            {step === 2 && (
              <>
                <p>{details.name} · {selected?.name} · {details.date} · {money(selected?.price ?? 0)}</p>
                <label>Payment at reception
                  <select name="method"><option value="cash">Cash</option><option value="upi">UPI</option></select>
                </label>
                <Link className="text-link" to="/terms" target="_blank">Read membership terms <ArrowUpRight size={15} /></Link>
                <label className="checkbox"><input name="terms" type="checkbox" required /> I accept the membership application terms.</label>
              </>
            )}
          </ActionForm>
          {step > 0 && <button className="button secondary" onClick={() => setStep(step - 1)}>Back</button>}
        </Panel>
      )}
    </ClubPage>
  )
}

export function ClubTerms() {
  const { site: { content: c } } = useContext(club)
  return (
    <ClubPage title="Membership terms">
      <p className="preserve-lines">{c.terms || 'Your online application is subject to club review. Confirm your start date and fee with reception. You will receive an account activation invitation after approval.'}</p>
    </ClubPage>
  )
}

function Calculator() {
  const [bmi, setBmi] = useState<number | null>(null)
  const category = bmi === null ? '' : bmi < 18.5 ? 'Underweight range' : bmi < 25 ? 'Healthy weight range' : bmi < 30 ? 'Overweight range' : 'Higher BMI range'
  const marker = bmi === null ? 0 : Math.min(96, Math.max(4, ((bmi - 14) / (36 - 14)) * 100))
  return (
    <Panel title="Calculate your BMI">
      <div className="bmi-grid">
        <ActionForm
          label="Calculate BMI"
          success=""
          submit={async v => {
            const height = Number(field(v, 'height')) / 100
            const weight = Number(field(v, 'weight'))
            if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || weight <= 0) throw new Error('Enter a positive height and weight.')
            setBmi(weight / (height * height))
          }}
        >
          <div className="calculator-fields">
            <label>Height (cm)<input name="height" type="number" min="1" max="300" step=".1" required placeholder="e.g. 175" /></label>
            <label>Weight (kg)<input name="weight" type="number" min="1" max="700" step=".1" required placeholder="e.g. 72" /></label>
          </div>
        </ActionForm>
        <div className="bmi-result-card">
          {bmi !== null ? (
            <>
              <output aria-live="polite" className="bmi-output">Your BMI is <strong>{bmi.toFixed(1)}</strong></output>
              <span className="bmi-badge">{category}</span>
              <div className="bmi-scale" aria-hidden="true"><div className="bmi-marker" style={{ left: `${marker}%` }} /></div>
              <div className="bmi-scale-labels" aria-hidden="true"><span>&lt;18.5</span><span>18.5–24.9</span><span>25–29.9</span><span>30+</span></div>
            </>
          ) : (
            <p className="bmi-placeholder">Enter your height and weight to view your BMI score and general screening range.</p>
          )}
          <p>BMI is a general screening measure. Individual fitness also depends on factors such as body composition, strength and health history.</p>
        </div>
      </div>
    </Panel>
  )
}
