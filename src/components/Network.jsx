// One system in the middle, seven screens and tools around it. Press one: the change starts there and every other part is ticked.
import { useState } from 'react'
import { connected } from '../data/site'

// Clockwise from the top, in the order of `connected`: place in %, colour, icon on a 24 x 24 grid.
const parts = [
  { x: 50, y: 9, c: '#2340c8', d: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M3 12h18M12 3c-5 5-5 13 0 18c5-5 5-13 0-18' },
  { x: 87, y: 30, c: '#1b2a78', d: 'M9 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2M11 18h2' },
  { x: 87, y: 59, c: '#5b7bea', d: 'M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M3 10.5h18M7 14.5h3' },
  { x: 87, y: 88, c: '#2340c8', d: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9.5 8h5M9.5 12h5' },
  { x: 13, y: 88, c: '#1b2a78', d: 'M6 5h12a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-6l-5 4v-4H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3M8 10.5h8' },
  { x: 13, y: 59, c: '#5b7bea', d: 'M4 20h16M7 16v-4M12 16V5M17 16V9' },
  { x: 13, y: 30, c: '#2340c8', d: 'M4 8h8M18 8h2M4 16h2M12 16h8M15 5.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5M9 13.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5' },
]
const line = ({ x, y }) => (x === 50 ? `M50 59V${y}` : `M50 59C${x < 50 ? 26 : 74} 59 ${x < 50 ? 36 : 64} ${y} ${x} ${y}`)
const Tick = ({ className }) => (
  <svg viewBox="0 0 20 20" className={className} aria-hidden="true"><path d="M5.5 10.5l3 3 6-6.5" /></svg>
)

export function Network() {
  const [from, setFrom] = useState(0)
  return (
    <div className="net">
      <div className="net__map">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="net__lines" aria-hidden="true">
          {parts.map((p, i) => <path key={i} d={line(p)} data-on={i === from || undefined} />)}
        </svg>
        <div className="net__core">
          <strong>Your software</strong>
          <span className="net__new"><Tick className="net__ok" />{connected[from].name}</span>
          <i /><i />
        </div>
        {connected.map((c, i) => (
          <button key={c.name} type="button" className="net__node" aria-pressed={from === i} style={{ left: `${parts[i].x}%`, top: `${parts[i].y}%`, '--c': parts[i].c }} onClick={() => setFrom(i)}>
            <svg viewBox="0 0 24 24" className="net__icon" aria-hidden="true"><path d={parts[i].d} /></svg>
            {c.name}
            {i !== from && <Tick className="net__ok net__ok--corner" />}
          </button>
        ))}
      </div>
      <p className="net__say" aria-live="polite">
        <strong>{connected[from].event}</strong> Your software records it once, and every other screen and tool is up to date.
      </p>
    </div>
  )
}
