// The ground behind every section. Purely decorative.
import { useEffect, useId, useRef } from 'react'
import { driftWith } from './frames'

// Where the hero's pieces sit: [piece, x %, y %, width rem]
const pieces = [['orb', 47, 17, 2.4], ['ring', 95, 74, 9], ['ball', 40, 88, 3.4], ['star', 91, 16, 3.4]]

// Still folds for every other section. Each one has a clean upper edge and fades out below it, back to front.
const folds = {
  rise: ['M0 470C260 330 470 500 760 350S1210 40 1440 110V800H0Z', 'M0 610C300 480 560 660 860 480S1260 230 1440 280V800H0Z', 'M0 720C340 640 640 770 960 620S1300 440 1440 460V800H0Z'],
  dip: ['M0 130C190 170 330 420 640 430S1150 210 1440 260V800H0Z', 'M0 300C220 340 400 580 730 570S1210 400 1440 430V800H0Z', 'M0 500C260 520 460 700 800 690S1260 590 1440 600V800H0Z'],
  crest: ['M0 390C240 370 420 130 740 150S1190 420 1440 380V800H0Z', 'M0 560C260 540 480 300 800 330S1230 560 1440 530V800H0Z', 'M0 690C280 680 540 500 860 520S1260 690 1440 670V800H0Z'],
}
const PEACH = '#ffdfc4' // thin peach over blue turns grey, so this fold is nearly solid at its edge
const tints = { light: ['#a3b7fb', '#b3c0fa', PEACH], dark: ['#3d5ff0', '#4a63e6', '#5b7bea'], blue: ['#859cf6', '#9fb2fa', '#b6c4fc'] }

export function Backdrop({ tone = 'light', shape = 'rise', flip }) {
  const id = useId()
  return (
    <div className={`back back--${tone}`} aria-hidden="true">
      <svg className="back__folds" viewBox="0 0 1440 800" preserveAspectRatio="none" style={flip && { scale: '-1 1' }}>
        <defs>
          {tints[tone].map((c, i) => (
            <linearGradient key={c} id={`${id}${i}`} x1="0" y1="0" x2="0.12" y2="1">
              <stop stopColor={c} stopOpacity={c === PEACH ? 0.9 : 0.5} /><stop offset="0.55" stopColor={c} stopOpacity="0.1" /><stop offset="0.9" stopColor={c} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {folds[shape].map((d, i) => <path key={d} d={d} fill={`url(#${id}${i})`} />)}
      </svg>
    </div>
  )
}

/** The hero's small 3D pieces. They bob, and shift a little with the mouse. */
export function Floats() {
  const root = useRef(null)
  useEffect(() => {
    const el = root.current
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const onMove = (e) => {
      if (e.pointerType !== 'mouse' || still.matches) return
      el.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3))
      el.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3))
    }
    const box = el.parentElement
    box.addEventListener('pointermove', onMove, { passive: true })
    const stop = driftWith(el, 'bob')
    return () => { stop(); box.removeEventListener('pointermove', onMove) }
  }, [])

  return (
    <div className="back" ref={root} aria-hidden="true">
      {pieces.map(([name, x, y, w], i) => (
        <span key={name} className={`float ${x > 88 ? '' : 'float--inner'} ${y > 50 ? 'float--end' : ''}`} style={{ left: `${x}%`, top: `${y}%`, '--w': `${w}rem`, '--k': i % 2 ? -1 : 1, '--d': `${-i * 2.3}s` }}>
          <img src={`/img/float/${name}.webp`} alt="" loading="lazy" />
        </span>
      ))}
    </div>
  )
}
