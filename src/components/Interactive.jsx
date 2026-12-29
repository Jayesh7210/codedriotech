// Everything on the site that responds to the visitor. Each piece is readable before JavaScript runs.
import { useEffect, useId, useRef, useState } from 'react'
import { connected, pictureOf, process, services, situations, stages, timings } from '../data/site'
import { Arrow } from './Layout'
import { Backdrop } from './Backdrop'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** The hero ribbon: a sequence of rendered views that follows the pointer and can be dragged. */
const VIEWS = 21
const view = (i) => `/img/hero/${String(i).padStart(2, '0')}.webp`
export function Turntable() {
  const canvas = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    const mid = (VIEWS - 1) / 2
    let stop = false, raf = 0, at = mid, aim = mid, drawn = -1, drag = null, lastInput = -1e9, visible = true
    let frames = []

    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      if (!drag && !calm() && t - lastInput > 2500) aim = mid + Math.sin(t / 2600) * mid * 0.7 // sways when left alone
      at += (aim - at) * 0.09
      const i = Math.round(at)
      if (i === drawn) return
      drawn = i
      ctx.clearRect(0, 0, el.width, el.height)
      ctx.drawImage(frames[i], 0, 0)
    }
    const load = async () => {
      if (navigator.connection?.saveData) return
      frames = await Promise.all(Array.from({ length: VIEWS }, async (_, i) => {
        const img = new Image()
        img.src = view(i)
        await img.decode()
        return img
      }))
      if (stop) return
      el.width = frames[0].naturalWidth
      el.height = frames[0].naturalHeight
      setReady(true)
      raf = requestAnimationFrame(tick)
    }
    const clamp = (v) => Math.max(0, Math.min(VIEWS - 1, v))
    const onMove = (e) => {
      if (drag) aim = clamp(drag.aim + ((e.clientX - drag.x) / el.clientWidth) * VIEWS * 1.3)
      else if (e.pointerType === 'mouse' && !calm()) aim = clamp((e.clientX / innerWidth) * (VIEWS - 1))
      else return
      lastInput = performance.now()
    }
    const onDown = (e) => { drag = { x: e.clientX, aim: at }; el.setPointerCapture(e.pointerId) }
    const onUp = () => { drag = null }
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    seen.observe(el)
    addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerdown', onDown)
    addEventListener('pointerup', onUp)
    addEventListener('pointercancel', onUp)
    // The other views wait until the page itself has loaded.
    const start = () => load().catch(() => {}) // the still picture stays if a view fails
    if (document.readyState === 'complete') start()
    else addEventListener('load', start, { once: true })
    return () => {
      stop = true
      cancelAnimationFrame(raf)
      seen.disconnect()
      removeEventListener('load', start)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerup', onUp)
      removeEventListener('pointercancel', onUp)
      el.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return (
    <div className="turn" data-ready={ready || undefined}>
      <img src={view((VIEWS - 1) / 2)} alt="" width="880" height="660" fetchPriority="high" />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  )
}

/** Leans its picture toward the pointer. */
export function Tilt({ className = '', children }) {
  const el = useRef(null)
  const move = (e) => {
    if (e.pointerType !== 'mouse' || calm()) return
    const r = el.current.getBoundingClientRect()
    el.current.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 16}deg`)
    el.current.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 22}deg`)
  }
  const reset = () => { el.current.style.removeProperty('--rx'); el.current.style.removeProperty('--ry') }
  return <div ref={el} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={reset}><div className="tilt__in">{children}</div></div>
}

/** Service names in large type; the picture changes with the one under the pointer or focus. */
export function ServiceExplorer() {
  const [on, setOn] = useState(0)
  return (
    <div className="explore">
      <ul className="explore__list">
        {services.map((s, i) => (
          <li key={s.slug}>
            <a href={`/services/${s.slug}`} data-on={i === on || undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(i) }} onFocus={() => setOn(i)}>
              <img src={pictureOf(s)} alt="" width="860" height="780" loading="lazy" />
              <span><strong>{s.name}</strong><span className="explore__short">{s.short}</span></span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
      <div className="explore__stage" aria-hidden="true">
        {services.map((s, i) => <img key={s.slug} src={pictureOf(s)} alt="" width="860" height="780" loading="lazy" data-on={i === on || undefined} />)}
      </div>
    </div>
  )
}

/** Pick a problem, read our answer. */
export function Conversation() {
  const [on, setOn] = useState(0)
  const s = situations[on]
  const service = services.find((x) => x.slug === s.slug)
  return (
    <div className="talk">
      <ul className="talk__asks">
        {situations.map((x, i) => (
          <li key={x.slug}><button type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{x.problem}</button></li>
        ))}
      </ul>
      <div className="talk__reply" aria-live="polite">
        <img src="/img/drio.webp" alt="" width="582" height="900" loading="lazy" />
        <div className="bubble" key={on}>
          <p>{s.answer}</p>
          <a className="link" href={`/services/${s.slug}`}>{service.name}</a>
        </div>
      </div>
    </div>
  )
}

/** One system in the middle. Press any part and watch the update reach the others. */
const spot = (i) => {
  const a = (i / connected.length) * Math.PI * 2 - Math.PI / 2
  return { x: 50 + 39 * Math.cos(a), y: 50 + 39 * Math.sin(a) }
}
const pct = (n) => `${n.toFixed(2)}%`
export function Network() {
  const [from, setFrom] = useState(null)
  const [run, setRun] = useState(0)
  const press = (i) => { setFrom(i); setRun((r) => r + 1) }
  return (
    <div className="net">
      <div className="net__map">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="39" className="net__orbit" />
          <circle cx="50" cy="50" r="25" className="net__orbit" />
          {connected.map((c, i) => <line key={c.name} x1="50" y1="50" x2={spot(i).x.toFixed(2)} y2={spot(i).y.toFixed(2)} />)}
        </svg>
        <div className="net__core" key={`core${run}`} data-live={run > 0 || undefined}><span>Your software</span></div>
        {from !== null && connected.map((c, i) => (
          <i key={`${run}-${c.name}`} className={i === from ? 'net__dot net__dot--in' : 'net__dot'} style={{ '--x': pct(spot(i).x), '--y': pct(spot(i).y) }} />
        ))}
        {connected.map((c, i) => (
          <button key={c.name} type="button" className="net__node" aria-pressed={from === i} style={{ left: pct(spot(i).x), top: pct(spot(i).y) }} onClick={() => press(i)}>{c.name}</button>
        ))}
      </div>
      <p className="net__say" aria-live="polite">
        {from === null
          ? 'Choose any part of the system to see what happens when something changes there.'
          : <><strong>{connected[from].event}</strong> Your software records it once, and every other screen and tool is up to date.</>}
      </p>
    </div>
  )
}

/** The five steps as a path you can move along. */
const wave = (i) => ({ x: 10 + i * 20, y: i % 2 ? 26 : 74 })
const waveD = process.map((_, i) => {
  const p = wave(i)
  if (!i) return `M0 50 C4 50 5 ${p.y} ${p.x} ${p.y}`
  const q = wave(i - 1)
  return `C${q.x + 10} ${q.y} ${p.x - 10} ${p.y} ${p.x} ${p.y}`
}).join(' ') + ' C95 74 96 50 100 50'
export function Journey() {
  const [on, setOn] = useState(0)
  const p = process[on]
  return (
    <div className="trip">
      <div className="trip__path">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={waveD} className="trip__line" /></svg>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="trip__done" style={{ clipPath: `inset(-1rem ${90 - on * 20}% -1rem -1rem)` }}>
          <path d={waveD} className="trip__line" />
        </svg>
        {process.map((s, i) => (
          <button key={s.name} type="button" className="trip__stop" aria-pressed={i === on} data-done={i <= on || undefined} style={{ left: `${wave(i).x}%`, top: `${wave(i).y}%` }} onClick={() => setOn(i)}>
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <div className="trip__text" aria-live="polite">
        <h3>{p.name}</h3>
        <p>{p.text}</p>
        <p className="trip__get"><strong>You receive</strong> {p.get.charAt(0).toLowerCase() + p.get.slice(1)}.</p>
      </div>
    </div>
  )
}

/** A project brief written as one sentence. The choices are carried over to the contact form. */
export function Brief({ service }) {
  const id = useId()
  const [need, setNeed] = useState(service?.slug ?? services[0].slug)
  const [stage, setStage] = useState(stages[0].id)
  const [when, setWhen] = useState(timings[0].id)
  const pick = (name, label, value, set, items, end) => (
    <span className="brief__pick">
      <label className="sr" htmlFor={id + name}>{label}</label>
      <select id={id + name} value={value} onChange={(e) => set(e.target.value)}>
        {items.map((o) => <option key={o.id} value={o.id}>{o.text}</option>)}
      </select>{end}
    </span>
  )
  return (
    <section className="brief" aria-labelledby={`${id}h`}>
      <Backdrop tone="blue" />
      <div className="wrap">
        <h2 id={`${id}h`}>Start with one sentence</h2>
        <div className="brief__line">
          We need help with {pick('need', 'Service', need, setNeed, services.map((s) => ({ id: s.slug, text: s.name.replace(/^(?!AI|UI)./, (c) => c.toLowerCase()) })), '.')}
          {' '}Today we have {pick('stage', 'What you have today', stage, setStage, stages, ',')}
          {' '}and we want to start {pick('when', 'When you want to start', when, setWhen, timings, '.')}
        </div>
        <a className="btn btn--white" href={`/contact?service=${need}&stage=${stage}&when=${when}`}>Continue <Arrow /></a>
        <p className="brief__note">Next, you add your name and any details. The first call takes 30 minutes.</p>
      </div>
    </section>
  )
}

/** Press Drio, get a different answer. */
const lines = ['Hi, I am Drio.', 'I test every button. Twice.', 'Have you tried describing the problem first?', 'Weekly demos are my favourite day.', 'That tickles.']
export function Drio({ say = lines }) {
  const [n, setN] = useState(0)
  return (
    <Tilt className="drio">
      <button type="button" className="drio__btn" onClick={() => setN((n + 1) % say.length)} aria-label="Say hello to Drio, the CodeDrio robot mascot">
        <img key={n} src="/img/drio.webp" alt="" width="582" height="900" />
      </button>
      <p className="bubble drio__say" role="status" key={`s${n}`}>{say[n]}</p>
    </Tilt>
  )
}
