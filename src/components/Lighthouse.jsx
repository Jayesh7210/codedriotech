// A lighthouse whose beam sweeps the section by itself and lights each technology it passes. They stay lit until the round ends.
import { useEffect, useRef } from 'react'
import { technologies } from '../data/site'
import { driftWith, halt, REST, run, SLOW } from './frames'
import { Arrow, Btn } from './Layout'

// Where each name sits beside the card on wide screens: distance from its side, then from the top, in %.
const spots = [[4, 12], [0, 32], [7, 51], [1, 70], [2, 89], [3, 14], [0, 34], [6, 53], [2, 72], [5, 90]]
const wave = (y, a) => `M0 ${y}${[0, 1, 2, 3].map((i) => `C${i * 300 + 75} ${y - a} ${i * 300 + 225} ${y + a} ${i * 300 + 300} ${y}`).join('')}V90H0Z`
const turn = (d) => ((d + 540) % 360 + 360) % 360 - 180 // the shortest way round, in degrees

// One round, in seconds: all dark, the beam crosses, everything stays lit. The next round crosses the other way.
const DARK = 0.7, CROSS = 5, HOLD = 3
const RIGHT = 52, LEFT = -208 // the ends of the swing, lower right to lower left over the top, in degrees
const STILL = -168 // where the beam rests under reduced motion; the same value is in site.css

export function Lighthouse() {
  const stage = useRef(null)

  useEffect(() => {
    const box = stage.current
    const beam = box.querySelector('.light__beam')
    const tower = box.querySelector('.light__tower')
    const names = [...box.querySelectorAll('.light__tech li')]
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let lamp = { x: 0, y: 0 }, spread = [], angle = RIGHT, from = RIGHT, clock = 0, lit = false

    const measure = () => {
      const b = box.getBoundingClientRect(), t = tower.getBoundingClientRect()
      lamp = { x: t.left - b.left + t.width / 2, y: t.top - b.top + t.height * 0.205 }
      const c = beam.parentElement.getBoundingClientRect()
      beam.style.left = `${lamp.x + b.left - c.left}px`
      beam.style.top = `${lamp.y + b.top - c.top}px`
      spread = names.map((el) => {
        const r = el.getBoundingClientRect()
        const dx = r.left - b.left + r.width / 2 - lamp.x, dy = r.top - b.top + r.height / 2 - lamp.y
        return -78 + turn(Math.atan2(dy, dx) * 180 / Math.PI + 78) // on the same scale as the swing
      })
    }
    const paint = () => {
      beam.style.transform = `rotate(${angle.toFixed(2)}deg)`
      const way = from === RIGHT ? -1 : 1
      names.forEach((el, i) => el.classList.toggle('is-lit', lit || (clock > DARK && (angle - spread[i]) * way > -6)))
    }
    const loop = (passed) => {
      if (still.matches) return null
      clock += Math.min(passed, 0.25)
      if (clock >= DARK + CROSS + HOLD) { clock = 0; from = from === RIGHT ? LEFT : RIGHT }
      const u = Math.max(0, Math.min(1, (clock - DARK) / CROSS))
      angle = from + ((from === RIGHT ? LEFT : RIGHT) - from) * (1 - Math.cos(Math.PI * u)) / 2
      lit = u === 1
      paint()
      return u > 0 && u < 1 ? SLOW : REST // the beam's soft edges hide the lower rate
    }
    // Back to the start of a round, or to the still picture: beam to the left and every name lit.
    const reset = () => {
      halt(loop)
      clock = 0
      from = RIGHT
      lit = still.matches
      angle = lit ? STILL : RIGHT
      paint()
    }
    const section = box.closest('section')
    const size = new ResizeObserver(() => { measure(); paint() })
    // A round begins once the section reaches the middle of the screen, and is dropped when it has left.
    const middle = new IntersectionObserver(([e]) => { if (e.isIntersecting) run(loop) }, { rootMargin: '-35% 0px -35% 0px' })
    const gone = new IntersectionObserver(([e]) => { if (!e.isIntersecting) reset() })
    const onStill = () => { reset(); run(loop) }
    const calmSea = driftWith(box.querySelector('.light__sea'), 'tide')
    reset()
    size.observe(box)
    size.observe(tower)
    middle.observe(section)
    gone.observe(section)
    still.addEventListener('change', onStill)
    return () => {
      halt(loop)
      calmSea()
      size.disconnect()
      middle.disconnect()
      gone.disconnect()
      still.removeEventListener('change', onStill)
    }
  }, [])

  return (
    <section className="band band--navy curve light" aria-labelledby="light-h">
      <div className="wrap">
        <div className="light__stage" ref={stage}>
          <p className="light__top">The technology we build with</p>
          <ul className="light__tech">
            {technologies.map((name, i) => <li key={name} style={{ '--x': `${spots[i][0]}%`, '--y': `${spots[i][1]}%` }}>{name}</li>)}
          </ul>
          <div className="light__card">
            <div className="light__ground" />
            <div className="light__beam" aria-hidden="true" />
            <div className="light__tower">
              <img src="/img/lighthouse.webp" alt="" width="840" height="1200" loading="lazy" />
            </div>
            <div className="light__sea" aria-hidden="true">
              <svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path d={wave(34, 26)} fill="#5b7bea" opacity="0.55" /></svg>
              <svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path d={wave(56, 22)} fill="#2340c8" /></svg>
            </div>
            <div className="light__text">
              <h2 id="light-h">Got a big idea? <em>We will light the way.</em></h2>
              <p>Tell us what you want to build. We plan it with you, build it in short steps and look after it once it is live.</p>
              <div className="btns"><Btn href="/contact">Start a project <Arrow /></Btn></div>
              <p className="light__note">You get a written estimate before any work starts.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
