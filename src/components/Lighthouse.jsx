// A lighthouse whose beam sweeps the section, follows the mouse, and lights each technology it passes.
import { useEffect, useRef } from 'react'
import { technologies } from '../data/site'
import { Backdrop } from './Backdrop'
import { Arrow, Btn } from './Layout'

// Where each name sits beside the card on wide screens: distance from its side, then from the top, in %.
const spots = [[4, 12], [0, 32], [7, 51], [1, 70], [2, 89], [3, 14], [0, 34], [6, 53], [2, 72], [5, 90]]
const wave = (y, a) => `M0 ${y}${[0, 1, 2, 3].map((i) => `C${i * 300 + 75} ${y - a} ${i * 300 + 225} ${y + a} ${i * 300 + 300} ${y}`).join('')}V90H0Z`
const turn = (d) => ((d + 540) % 360 + 360) % 360 - 180 // the shortest way round, in degrees

export function Lighthouse() {
  const stage = useRef(null)

  useEffect(() => {
    const box = stage.current
    const beam = box.querySelector('.light__beam')
    const tower = box.querySelector('.light__tower')
    const names = [...box.querySelectorAll('.light__tech li, .light__top')]
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    let lamp = { x: 0, y: 0 }, spread = [], angle = -168, aim = null, clock = 0, last = 0, raf = 0, visible = false

    const measure = () => {
      const b = box.getBoundingClientRect(), t = tower.getBoundingClientRect()
      lamp = { x: t.left - b.left + t.width / 2, y: t.top - b.top + t.height * 0.205 }
      const c = beam.parentElement.getBoundingClientRect()
      beam.style.left = `${lamp.x + b.left - c.left}px`
      beam.style.top = `${lamp.y + b.top - c.top}px`
      spread = names.map((el) => {
        const r = el.getBoundingClientRect()
        const dx = r.left - b.left + r.width / 2 - lamp.x, dy = r.top - b.top + r.height / 2 - lamp.y
        return Math.atan2(dy, dx) * 180 / Math.PI
      })
    }
    const paint = () => {
      beam.style.transform = `rotate(${angle.toFixed(2)}deg)`
      names.forEach((el, i) => el.classList.toggle('is-lit', Math.abs(turn(spread[i] - angle)) < 12))
    }
    const loop = (ms) => {
      const dt = Math.min(ms - last, 250) / 1000
      last = ms
      if (aim === null) clock += dt
      // Left to itself the lamp swings from the lower right, over the top, to the lower left and back.
      const goal = aim ?? -78 - 130 * Math.sin(clock * 0.36 + 0.83)
      const step = turn(goal - angle) * Math.min(1, dt * 5)
      angle += Math.max(-150 * dt, Math.min(150 * dt, step))
      paint()
      raf = visible && !still.matches ? requestAnimationFrame(loop) : 0
    }
    const wake = () => {
      if (visible && !raf && !still.matches) { last = performance.now(); raf = requestAnimationFrame(loop) }
    }
    const section = box.closest('section')
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const b = box.getBoundingClientRect()
      const dx = e.clientX - b.left - lamp.x, dy = e.clientY - b.top - lamp.y
      if (Math.hypot(dx, dy) > 40) aim = Math.atan2(dy, dx) * 180 / Math.PI
    }
    const onLeave = () => { aim = null }
    const size = new ResizeObserver(() => { measure(); paint() })
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() })
    size.observe(box)
    size.observe(tower)
    seen.observe(section)
    section.addEventListener('pointermove', onMove, { passive: true })
    section.addEventListener('pointerleave', onLeave)
    still.addEventListener('change', wake)
    return () => {
      visible = false
      cancelAnimationFrame(raf)
      size.disconnect()
      seen.disconnect()
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
      still.removeEventListener('change', wake)
    }
  }, [])

  return (
    <section className="band band--navy curve light" aria-labelledby="light-h">
      <Backdrop tone="dark" flip />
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
              <svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path d={wave(34, 26)} fill="#5b7cf5" opacity="0.55" /></svg>
              <svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path d={wave(56, 22)} fill="#1d4ed8" /></svg>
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
