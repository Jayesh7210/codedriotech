// The five steps as a path you can move along, with a picture of what the client receives at each one.
import { useState } from 'react'
import { process } from '../data/site'
import { Arrow } from './Layout'
import { Tick } from './Problems'

const wave = (i) => ({ x: 10 + i * 20, y: i % 2 ? 28 : 72 })
const path = process.map((_, i) => {
  const p = wave(i)
  if (!i) return `M-100 50 H0 C4 50 5 ${p.y} ${p.x} ${p.y}`
  const q = wave(i - 1)
  return `C${q.x + 10} ${q.y} ${p.x - 10} ${p.y} ${p.x} ${p.y}`
}).join(' ') + ' C95 72 96 50 100 50 H200' // runs on past both sides of the page

// Icons on a 24 x 24 grid: talk, draw, code, launch, care.
const icons = [
  'M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M8 11h8',
  'M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4',
  'M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14',
  'M12 3c4 3 5 7 4 12H8c-1-5 0-9 4-12M8 11l-3 4v3l3-3M16 11l3 4v3l-3-3M12 18v3M12 8v1.5',
  'M12 20C5 15.5 3 12 3 9a4.5 4.5 0 0 1 9-1.500A4.5 4.5 0 0 1 21 9c0 3-2 6.5-9 11',
]

const title = (text) => <text x="26" y="42" fill="#101735" fontSize="19" fontWeight="680">{text}</text>
const pill = (x, w, text, fill = '#e6eafd') => (
  <>
    <rect x={x} y="22" width={w} height="30" rx="15" fill={fill} />
    <text x={x + w / 2} y="42.5" textAnchor="middle" fill="#101735" fontSize="15" fontWeight="620">{text}</text>
  </>
)
// What the client receives, drawn on a 340 x 210 card.
const receive = [
  <>
    {title('Plan and estimate')}
    {['#5b7bea', '#2340c8', '#ff8a1f'].map((c, i) => (
      <g key={c}><Tick x={38} y={76 + i * 32} r={11} fill={c} /><rect x="60" y={71 + i * 32} width={150 - i * 24} height="10" rx="5" fill="#bcc5e6" /><rect x="262" y={71 + i * 32} width="52" height="10" rx="5" fill="#d9e0fb" /></g>
    ))}
    <rect x="26" y="162" width="288" height="30" rx="15" fill="#edf0fc" /><rect x="40" y="172" width="70" height="10" rx="5" fill="#939dc8" /><rect x="238" y="170" width="62" height="14" rx="7" fill="#2340c8" />
  </>,
  <>
    {title('Prototype')}{pill(222, 92, 'Approved')}
    <rect x="26" y="66" width="136" height="122" rx="16" fill="#edf0fc" /><rect x="40" y="80" width="108" height="48" rx="10" fill="url(#tp-top)" /><rect x="40" y="140" width="80" height="9" rx="4.5" fill="#bcc5e6" /><rect x="40" y="158" width="54" height="9" rx="4.5" fill="#d8def2" />
    <rect x="178" y="66" width="136" height="122" rx="16" fill="#fff1e4" /><rect x="192" y="80" width="70" height="9" rx="4.5" fill="#f3b47e" /><rect x="192" y="98" width="108" height="9" rx="4.5" fill="#ffd9b8" /><rect x="192" y="138" width="108" height="34" rx="17" fill="#ff8a1f" />
    <path d="M262 150l34 13-14 6-6 14z" fill="#101735" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
  </>,
  <>
    {title('Weekly demo')}{pill(222, 92, 'Your code', '#ffe4cc')}
    <rect x="26" y="66" width="288" height="92" rx="18" fill="url(#tp-top)" />
    <circle cx="170" cy="112" r="25" fill="#fff" /><path d="M163 100.500v23l19-11.500z" fill="#2340c8" stroke="#2340c8" strokeWidth="3" strokeLinejoin="round" />
    <path d="M30 178H310" stroke="#dde2f5" strokeWidth="8" strokeLinecap="round" /><path d="M30 178H190" stroke="#ff8a1f" strokeWidth="8" strokeLinecap="round" /><circle cx="190" cy="178" r="9" fill="#2340c8" />
  </>,
  <>
    {[0, 1, 2].map((i) => <circle key={i} cx={34 + i * 18} cy="37" r="5" fill={['#5b7bea', '#2340c8', '#ff8a1f'][i]} />)}
    <rect x="96" y="24" width="136" height="26" rx="13" fill="#edf0fc" />{pill(246, 68, 'Live', '#c9f2dc')}
    <rect x="26" y="66" width="288" height="66" rx="16" fill="url(#tp-top)" /><rect x="44" y="84" width="118" height="12" rx="6" fill="#fff" /><rect x="44" y="104" width="72" height="10" rx="5" fill="#fff" opacity="0.6" />
    {[0, 1, 2].map((i) => <g key={i}><circle cx={46 + i * 100} cy="166" r="17" fill={['#5b7bea', '#2340c8', '#ff8a1f'][i]} /><circle cx={46 + i * 100} cy="161" r="5.5" fill="#fff" /><path d={`M${35 + i * 100} 176a11 8.5 0 0 1 22 0z`} fill="#fff" /><rect x={70 + i * 100} y="161" width="40" height="10" rx="5" fill="#d8def2" /></g>)}
  </>,
  <>
    {title('All running')}{pill(222, 92, 'Updated', '#c9f2dc')}
    <rect x="26" y="66" width="288" height="78" rx="18" fill="#edf0fc" />
    <path d="M42 108H100l12-24 20 44 16-34 10 14H298" fill="none" stroke="#2340c8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    {[0, 1].map((i) => <g key={i}><Tick x={38 + i * 148} y={174} r={11} fill={['#5b7bea', '#ff8a1f'][i]} /><rect x={58 + i * 148} y="169" width={90 - i * 14} height="10" rx="5" fill="#bcc5e6" /></g>)}
  </>,
]

const Line = ({ id }) => <path d={path} className="trip__line" stroke={id ? `url(#${id})` : undefined} />

export function Journey() {
  const [on, setOn] = useState(0)
  const p = process[on]
  const next = process[on + 1]
  return (
    <div className="trip">
      <div className="trip__path">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="tp-line" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0"><stop stopColor="#5b7bea" /><stop offset="0.5" stopColor="#2340c8" /><stop offset="1" stopColor="#1b2f86" /></linearGradient>
            <linearGradient id="tp-top" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4a6bee" /><stop offset="1" stopColor="#2340c8" /></linearGradient>
          </defs>
          <Line />
        </svg>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style={{ clipPath: `inset(-1rem ${on === process.length - 1 ? '-100%' : `${90 - on * 20}%`} -1rem -100%)` }}><Line id="tp-line" /></svg>
        {process.map((s, i) => (
          <button key={s.name} type="button" className="trip__stop" aria-pressed={i === on} data-done={i <= on || undefined} style={{ left: `${wave(i).x}%`, top: `${wave(i).y}%`, '--c': ['#5b7bea', '#3f5fdc', '#2340c8', '#1f389f', '#1b2f86'][i] }} onClick={() => setOn(i)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[i]} /></svg>
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <div className="trip__step">
        <svg viewBox="0 0 420 270" className="trip__pic" aria-hidden="true">
          <rect x="44" y="34" width="340" height="210" rx="34" fill="#ff8a1f" transform="rotate(-5 214 139)" />
          <g transform="translate(40 30)"><rect width="340" height="210" rx="28" className="fix__card" />{receive[on]}</g>
        </svg>
        <div className="trip__text">
          <div aria-live="polite">
            <h3>{p.name}</h3>
            <p>{p.text}</p>
            <p className="trip__get"><strong>You receive</strong> {p.get.charAt(0).toLowerCase() + p.get.slice(1)}.</p>
          </div>
          <div className="btns">
            {next && <button type="button" className="btn btn--line" onClick={() => setOn(on + 1)}>Next: {next.name} <Arrow /></button>}
            <a className="link" href="/process">See how we work in detail</a>
          </div>
        </div>
      </div>
    </div>
  )
}
