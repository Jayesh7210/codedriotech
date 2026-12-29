// The hero picture: a hand-drawn idea on one side of a moving line, the finished software on the other.
// The line sweeps by itself and can be dragged; the mouse only tilts the picture.
import { useEffect, useRef } from 'react'
import { halt, REST, run, SMOOTH } from './frames'
import { box, scribble, stroke } from './pencil'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export const Pencil = ({ d, bold }) => <path d={d} className={bold ? 'sk__line sk__line--bold' : 'sk__line'} />

const bars = [54, 88, 70, 116, 96, 142, 124]
const rows = [0, 1, 2]
const menu = ['Today', 'Orders', 'Customers', 'Reports']

/** One depth of the scene, drawn twice and cut along the line. */
const Layer = ({ name, idea, built }) => (
  <div className={`sk__layer sk__layer--${name}`}>
    <div className="sk__idea"><svg viewBox="0 0 880 660">{idea}</svg></div>
    <div className="sk__built"><svg viewBox="0 0 880 660">{built}</svg></div>
  </div>
)

const windowIdea = (
  <>
    <rect x="80" y="80" width="650" height="430" rx="10" className="sk__paper" />
    <Pencil bold d={box(80, 80, 650, 430)} />
    <Pencil d={stroke(80, 122, 730, 122) + stroke(236, 122, 236, 510) + box(96, 94, 14, 14) + box(118, 94, 14, 14) + box(140, 94, 14, 14)} />
    {menu.map((m, i) => <Pencil key={m} d={box(100, 152 + i * 46, 18, 18) + scribble(130, 162 + i * 46, 60 + (i % 2) * 18)} />)}
    <Pencil bold d={scribble(262, 160, 120)} />
    <Pencil d={box(262, 186, 290, 180) + stroke(280, 346, 534, 346)} />
    {bars.map((h, i) => <Pencil key={h} d={box(286 + i * 36, 346 - h, 20, h)} />)}
    <Pencil d={box(572, 186, 134, 180) + stroke(572, 186, 706, 366) + stroke(706, 186, 572, 366)} />
    {rows.map((i) => <Pencil key={i} d={box(262, 390 + i * 38, 20, 20) + scribble(296, 401 + i * 38, 130 - i * 20) + stroke(460, 401 + i * 38, 540, 401 + i * 38)} />)}
  </>
)

const windowBuilt = (
  <>
    <defs>
      <linearGradient id="sk-side" x1="0" y1="0" x2="0.5" y2="1"><stop stopColor="#3557e6" /><stop offset="1" stopColor="#2036aa" /></linearGradient>
      <linearGradient id="sk-bar" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#9db1fb" /><stop offset="1" stopColor="#4a6bee" /></linearGradient>
      <linearGradient id="sk-hot" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffa64d" /><stop offset="1" stopColor="#ff8a1f" /></linearGradient>
      <clipPath id="sk-win"><rect x="80" y="80" width="650" height="430" rx="22" /></clipPath>
    </defs>
    <g clipPath="url(#sk-win)">
      <rect x="80" y="80" width="650" height="430" fill="#fff" />
      <rect x="80" y="80" width="156" height="430" fill="url(#sk-side)" />
      {[0, 1, 2].map((i) => <circle key={i} cx={104 + i * 20} cy="104" r="5.5" fill="#fff" opacity={0.9 - i * 0.25} />)}
      <rect x="92" y="143" width="132" height="36" rx="18" fill="#fff" opacity="0.2" />
      {menu.map((m, i) => (
        <g key={m} opacity={i ? 0.8 : 1}>
          <rect x="104" y={154 + i * 46} width="14" height="14" rx="4.5" fill="#fff" />
          <text x="130" y={166 + i * 46} fill="#fff" fontSize="15" fontWeight="620">{m}</text>
        </g>
      ))}
    </g>
    <text x="262" y="150" fontSize="25" fontWeight="700" letterSpacing="-0.6" fill="#101735">Good morning</text>
    <rect x="262" y="180" width="290" height="186" rx="20" fill="#f1f4fd" />
    {bars.map((h, i) => <rect key={h} x={286 + i * 36} y={350 - h} width="20" height={h} rx="8" fill={i === 5 ? 'url(#sk-hot)' : 'url(#sk-bar)'} opacity={i === 5 ? 1 : 0.85} />)}
    <rect x="572" y="180" width="134" height="186" rx="20" fill="#fff1e4" />
    <circle cx="639" cy="258" r="38" fill="none" stroke="#ffd9b8" strokeWidth="15" />
    <circle cx="639" cy="258" r="38" fill="none" stroke="url(#sk-hot)" strokeWidth="15" strokeLinecap="round" strokeDasharray="166 239" transform="rotate(-90 639 258)" />
    {rows.map((i) => (
      <g key={i}>
        <circle cx="273" cy={401 + i * 38} r="12" fill={['#5b7bea', '#ff8a1f', '#2340c8'][i]} />
        <rect x="296" y={396 + i * 38} width={130 - i * 20} height="10" rx="5" fill="#bcc5e6" />
        <rect x="466" y={390 + i * 38} width="74" height="22" rx="11" fill={i === 1 ? '#ffe4cc' : '#e6eafd'} />
      </g>
    ))}
  </>
)

const phoneIdea = (
  <>
    <rect x="596" y="214" width="190" height="372" rx="14" className="sk__paper" />
    <Pencil bold d={box(596, 214, 190, 372)} />
    <Pencil d={stroke(664, 232, 718, 232) + box(616, 256, 150, 104) + stroke(616, 256, 766, 360) + stroke(766, 256, 616, 360)} />
    {rows.map((i) => <Pencil key={i} d={box(616, 382 + i * 42, 26, 26) + scribble(656, 396 + i * 42, 90 - i * 14)} />)}
    <Pencil bold d={box(616, 522, 150, 40) + scribble(664, 542, 54)} />
  </>
)

const phoneBuilt = (
  <>
    <defs>
      <linearGradient id="sk-card" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#7c98ff" /><stop offset="0.5" stopColor="#3f63f2" /><stop offset="1" stopColor="#2340c8" /></linearGradient>
    </defs>
    <rect x="596" y="214" width="190" height="372" rx="34" fill="#101735" />
    <rect x="604" y="222" width="174" height="356" rx="27" fill="#fff" />
    <rect x="664" y="230" width="54" height="13" rx="6.5" fill="#101735" />
    <rect x="616" y="256" width="150" height="104" rx="20" fill="url(#sk-card)" />
    <path d="M632 330c18-4 22-34 42-30s22 18 40 6 20-26 36-28" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    <circle cx="750" cy="278" r="7" fill="#fff" />
    {rows.map((i) => (
      <g key={i}>
        <rect x="616" y={382 + i * 42} width="28" height="28" rx="10" fill={['#e6eafd', '#ffe4cc', '#cfd9fb'][i]} />
        <rect x="625" y={391 + i * 42} width="10" height="10" rx="3.5" fill={['#5b7bea', '#ff8a1f', '#2340c8'][i]} />
        <rect x="656" y={385 + i * 42} width={90 - i * 14} height="8" rx="4" fill="#939dc8" />
        <rect x="656" y={399 + i * 42} width={58 + i * 8} height="7" rx="3.5" fill="#d8def2" />
      </g>
    ))}
    <rect x="616" y="520" width="150" height="42" rx="21" fill="#2340c8" />
    <text x="691" y="546.5" textAnchor="middle" fill="#fff" fontSize="15.5" fontWeight="640">Book now</text>
  </>
)

const chipsIdea = (
  <>
    <g transform="translate(52 22)">
      <rect x="34" y="446" width="196" height="84" rx="10" className="sk__paper" />
      <Pencil bold d={box(34, 446, 196, 84) + 'M62 531l-4 25 27-24'} />
      <Pencil d={scribble(56, 474, 144) + scribble(56, 502, 90)} />
    </g>
    <circle cx="742" cy="112" r="40" className="sk__paper" />
    <Pencil bold d="M742 71c26-2 43 18 42 42s-20 41-44 40-41-20-39-43 20-41 46-37M724 113l13 14 25-29" />
  </>
)

const chipsBuilt = (
  <>
    <g transform="translate(52 22)">
      <path d="M62 446h140a28 28 0 0 1 28 28v28a28 28 0 0 1-28 28H86l-26 24q-5 3-4-3l3-21a28 28 0 0 1-25-28v-28a28 28 0 0 1 28-28z" fill="#101735" />
      <path d="M72 466q3 19 22 22-19 3-22 22-3-19-22-22 19-3 22-22z" fill="#8ea6ff" />
      <text x="106" y="483" fill="#fff" fontSize="16" fontWeight="640">Reply drafted</text>
      <rect x="106" y="495" width="84" height="8" rx="4" fill="#6a76ad" />
    </g>
    <circle cx="742" cy="112" r="40" fill="url(#sk-hot)" />
    <path d="M724 113l13 14 25-29" fill="none" stroke="#101735" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

// One round, in seconds: show the sketch, build the app, show it finished, go back to the sketch.
const IDEA = 0.8, BUILD = 3.4, DONE = 2.5, BACK = 2.3
const HALF = 0.56 // where the line stands under reduced motion; the same value is in site.css
const ease = (u) => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, u)))) / 2
const sweep = (s) => (s < IDEA + BUILD + DONE ? ease((s - IDEA) / BUILD) : 1 - ease((s - IDEA - BUILD - DONE) / BACK))

export function Sketch() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let drawn = '', visible = false, held = false, clock = 0
    let cut = still.matches ? HALF : 0, aim = cut, rx = 0, ry = 0, tx = 0, ty = 0
    const unit = (v) => Math.max(0, Math.min(1, v))

    const tick = (passed) => {
      const dt = Math.min(0.15, passed)
      if (!held && !still.matches) {
        clock = (clock + dt) % (IDEA + BUILD + DONE + BACK)
        aim = sweep(clock)
      }
      cut += (aim - cut) * (1 - Math.exp(-dt * 7))
      rx += (tx - rx) * (1 - Math.exp(-dt * 5))
      ry += (ty - ry) * (1 - Math.exp(-dt * 5))
      const next = [cut.toFixed(4), rx.toFixed(3), ry.toFixed(3)]
      if (next.join() === drawn) return still.matches ? null : REST // the sweep is resting at one end
      drawn = next.join()
      ;['--cut', '--rx', '--ry'].forEach((k, i) => el.style.setProperty(k, next[i]))
      return SMOOTH
    }
    const wake = () => { if (visible) run(tick) }
    const follow = (e) => {
      const r = el.getBoundingClientRect()
      aim = unit(((e.clientX - r.left) / r.width - 0.06) / 0.88)
      wake()
    }
    // Carry on from where the visitor left the line.
    const release = () => {
      if (!held) return
      held = false
      clock = IDEA + (BUILD * Math.acos(1 - 2 * aim)) / Math.PI
    }
    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || calm()) return
      tx = e.clientX / innerWidth - 0.5
      ty = e.clientY / innerHeight - 0.5
      wake()
    }
    const onDrag = (e) => { if (held) follow(e) }
    const onDown = (e) => { held = true; el.setPointerCapture(e.pointerId); follow(e) }
    const onStill = () => { if (still.matches) aim = HALF; wake() }
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); else halt(tick) })
    seen.observe(el)
    addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointermove', onDrag)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointerup', release)
    el.addEventListener('pointercancel', release)
    still.addEventListener('change', onStill)
    return () => {
      visible = false
      halt(tick)
      seen.disconnect()
      removeEventListener('pointermove', onMove)
      el.removeEventListener('pointermove', onDrag)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointerup', release)
      el.removeEventListener('pointercancel', release)
      still.removeEventListener('change', onStill)
    }
  }, [])

  return (
    <div className="sk" ref={root} aria-hidden="true">
      <div className="sk__scene">
        <Layer name="window" idea={windowIdea} built={windowBuilt} />
        <i className="sk__seam" />
        <Layer name="phone" idea={phoneIdea} built={phoneBuilt} />
        <Layer name="chips" idea={chipsIdea} built={chipsBuilt} />
      </div>
    </div>
  )
}
