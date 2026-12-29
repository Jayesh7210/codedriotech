// The moving ground behind every section: a ribbon of fine lines that bends around the pointer,
// and a few rendered pieces that drift at the edges. Purely decorative.
import { useEffect, useRef } from 'react'

const LINES = 22
const palettes = {
  light: ['#19c3ff', '#2f6bff', '#7a34f5', '#d46bff'],
  dark: ['#19c3ff', '#5b8dff', '#a07bff', '#e59bff'],
  blue: ['#7fe0ff', '#b9d0ff', '#d9c4ff', '#ffc9ff'],
}

// Where the pieces sit in each arrangement: [piece, x %, y %, width rem, blurred]
const sets = {
  hero: [['orb', 47, 17, 2.4], ['ring', 95, 74, 9], ['ball', 40, 88, 3.4], ['star', 91, 16, 3.4]],
  page: [['ring', 96, 64, 9], ['ball', 71, 34, 3.2], ['orb', 79, 74, 4.5], ['star', 60, 80, 2.8]],
  a: [['twist', 0, 40, 12, 1], ['ball', 97, 66, 6], ['star', 52, 6, 2.6]],
  b: [['orb', 98, 20, 9], ['ring', 1, 84, 8, 1], ['ball', 48, 91, 2.6]],
  c: [['ring', 97, 30, 9], ['ball', 2, 62, 6, 1], ['star', 90, 86, 3.2]],
  d: [['ball', 98, 14, 8, 1], ['star', 3, 24, 3.6], ['twist', 98, 78, 12]],
}

export function Backdrop({ tone = 'light', set, flip }) {
  const canvas = useRef(null)

  useEffect(() => {
    const el = canvas.current
    const box = el.parentElement
    const ctx = el.getContext('2d')
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const seed = box.getBoundingClientRect().top + scrollY
    let W = 0, H = 0, raf = 0, last = 0, visible = false, ink
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, on: 0, aim: 0 }

    const draw = (ms) => {
      const t = ms / 1000 + seed / 700
      ptr.x += (ptr.tx - ptr.x) * 0.12
      ptr.y += (ptr.ty - ptr.y) * 0.12
      ptr.on += (ptr.aim - ptr.on) * 0.07
      ctx.clearRect(0, 0, W, H)
      ctx.strokeStyle = ink
      ctx.lineWidth = 1.2
      const step = Math.max(14, W / 80)
      const amp = Math.min(H * 0.2, 170)
      const width = Math.min(H * 0.34, 260)
      const reach = 190
      for (let i = 0; i < LINES; i++) {
        const k = i / (LINES - 1) - 0.5
        ctx.globalAlpha = 0.16 + 0.3 * (1 - Math.abs(k) * 2)
        ctx.beginPath()
        for (let x = -step; x <= W + step; x += step) {
          const u = (flip ? W - x : x) / Math.max(W, 700)
          const twist = Math.sin(u * 4.6 + t * 0.22 + k * 0.9)
          let y = H * (0.74 - 0.46 * u) + amp * Math.sin(u * 5.2 + t * 0.3) + k * width * twist
          const dx = x - ptr.x, dy = y - ptr.y
          y += Math.sign(dy || 1) * 46 * ptr.on * Math.exp(-(dx * dx + dy * dy) / (reach * reach))
          if (x < 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
    }
    const loop = (ms) => {
      raf = 0
      if (ms - last > 30) { last = ms; draw(ms) } // about 30 frames a second is enough for a slow drift
      if (visible && !still.matches) raf = requestAnimationFrame(loop)
    }
    const wake = () => { if (visible && !raf) raf = requestAnimationFrame(loop) }
    const size = new ResizeObserver(() => {
      const r = Math.min(devicePixelRatio || 1, 1.5)
      W = box.clientWidth
      H = box.clientHeight
      el.width = W * r
      el.height = H * r
      ctx.scale(r, r)
      ink = ctx.createLinearGradient(0, 0, W, 0)
      palettes[tone].forEach((c, i, all) => ink.addColorStop(i / (all.length - 1), c))
      draw(performance.now())
    })
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake() })
    const onMove = (e) => {
      if (!visible || e.pointerType !== 'mouse' || still.matches) return
      const r = box.getBoundingClientRect()
      ptr.tx = e.clientX - r.left
      ptr.ty = e.clientY - r.top
      ptr.aim = 1
      box.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3))
      box.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3))
    }
    const onLeave = () => { ptr.aim = 0 }
    size.observe(box)
    seen.observe(box)
    addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    still.addEventListener('change', wake)
    return () => {
      visible = false
      cancelAnimationFrame(raf)
      size.disconnect()
      seen.disconnect()
      removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      still.removeEventListener('change', wake)
    }
  }, [tone, flip])

  return (
    <div className={`back back--${tone}`} aria-hidden="true">
      <canvas ref={canvas} />
      {set && sets[set].map(([name, x, y, w, blur], i) => (
        <span key={name} className={`float ${x > 88 || x < 4 ? '' : 'float--inner'} ${y > 50 ? 'float--end' : ''}`} style={{ left: `${x}%`, top: `${y}%`, '--w': `${w}rem`, '--k': i % 2 ? -1 : 1, '--d': `${-i * 2.3}s` }}>
          <img className={blur ? 'float__far' : undefined} src={`/img/float/${name}.webp`} alt="" loading="lazy" />
        </span>
      ))}
    </div>
  )
}
