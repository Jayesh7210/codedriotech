// Four everyday problems. Each picture shows today in pencil and the finished software laid over it, like the hero.
import { services, situations } from '../data/site'
import { box, scribble, stroke } from './pencil'
import { Pencil } from './Sketch'

const three = [0, 1, 2]
const colours = ['#5b7bea', '#2340c8', '#ff8a1f']
export const Tick = ({ x, y, r = 13, fill = '#2340c8' }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={fill} />
    <path d={`M${x - r * 0.42} ${y + r * 0.04}l${r * 0.32} ${r * 0.34} ${r * 0.56}-${r * 0.68}`} fill="none" stroke={fill === '#ff8a1f' ? '#101735' : '#fff'} strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" />
  </>
)

// Drawn on a 240 x 190 sheet and a 280 x 190 card.
const pictures = {
  'custom-software': {
    today: (
      <>
        <Pencil d={[1, 2, 3, 4, 5].map((i) => stroke(14, 14 + i * 27, 226, 14 + i * 27)).join('') + [66, 120, 172].map((x) => stroke(x, 14, x, 176)).join('') + box(14, 14, 212, 162)} />
        <Pencil d={scribble(22, 29, 36) + scribble(74, 29, 36) + scribble(128, 29, 36) + scribble(22, 56, 27) + scribble(74, 83, 36) + scribble(22, 110, 36) + scribble(74, 137, 27) + scribble(22, 164, 36)} />
        <Pencil bold d={stroke(70, 48, 116, 62) + stroke(116, 48, 70, 62) + stroke(126, 102, 168, 116) + 'M112 122c-10-26 70-30 68-8s-74 24-68 2'} />
      </>
    ),
    after: (
      <>
        <path d="M0 24A24 24 0 0 1 24 0H256A24 24 0 0 1 280 24V46H0Z" fill="url(#fx-top)" />
        <text x="22" y="30" fill="#fff" fontSize="17" fontWeight="660">Your team</text>
        {['Admin', 'Staff', 'Viewer'].map((role, i) => (
          <g key={role} transform={`translate(0 ${70 + i * 41})`}>
            <circle cx="36" cy="8" r="14" fill={colours[i]} />
            <circle cx="36" cy="4" r="4.5" fill="#fff" /><path d="M27 16a9 7 0 0 1 18 0z" fill="#fff" />
            <rect x="62" y="3" width={92 - i * 12} height="10" rx="5" fill="#bcc5e6" />
            <rect x="184" y="-6" width="76" height="28" rx="14" fill={['#e6eafd', '#cfd9fb', '#ffe4cc'][i]} />
            <text x="222" y="13.5" textAnchor="middle" fill="#101735" fontSize="15" fontWeight="620">{role}</text>
          </g>
        ))}
      </>
    ),
  },
  'web-development': {
    today: (
      <>
        <Pencil bold d={box(84, 52, 62, 112) + 'M108 150h14M62 74q-14 30 0 62M46 62q-22 42 0 88'} />
        <Pencil d={box(93, 64, 44, 72) + scribble(99, 82, 27) + scribble(99, 102, 27)} />
        <Pencil d={box(158, 24, 66, 40) + scribble(168, 45, 45) + 'M168 65l-4 13 15-13' + box(162, 98, 60, 36) + scribble(172, 117, 36) + 'M172 135l-4 12 14-12' + box(20, 16, 62, 34) + scribble(30, 34, 36)} />
      </>
    ),
    after: (
      <>
        <text x="22" y="40" fill="#101735" fontSize="19" fontWeight="680">Your order</text>
        <text x="22" y="64" fill="#454d6b" fontSize="15.5">On its way to you</text>
        <path d="M50 104H230" stroke="#dde2f5" strokeWidth="8" strokeLinecap="round" />
        <path d="M50 104H140" stroke="#2340c8" strokeWidth="8" strokeLinecap="round" />
        <Tick x={50} y={104} r={15} /><Tick x={140} y={104} r={15} />
        <circle cx="230" cy="104" r="12" fill="#fff" stroke="#bcc5e6" strokeWidth="5" />
        {['Packed', 'Sent', 'Arrived'].map((t, i) => <text key={t} x={50 + i * 90} y="144" textAnchor="middle" fill={i < 2 ? '#101735' : '#5b6488'} fontSize="15" fontWeight="600">{t}</text>)}
        <rect x="22" y="162" width="236" height="8" rx="4" fill="#edf0fc" />
      </>
    ),
  },
  'ai-automation': {
    today: (
      <>
        <Pencil bold d={box(18, 26, 76, 100) + box(146, 66, 76, 100)} />
        <Pencil d={[48, 68, 88, 108].map((y) => scribble(30, y, 54)).join('') + [88, 108, 128, 148].map((y) => scribble(158, y, 54)).join('')} />
        <Pencil bold d="M100 40c30-22 66-14 80 14M168 48l13 8 5-15M140 152c-30 22-70 14-84-12M68 145l-13-7-4 15" />
      </>
    ),
    after: (
      <>
        <text x="22" y="40" fill="#101735" fontSize="19" fontWeight="680">New invoice</text>
        {['Read', 'Checked', 'Filed'].map((t, i) => (
          <g key={t} transform={`translate(0 ${62 + i * 40})`}>
            <rect x="16" y="0" width="248" height="34" rx="17" fill={['#eef1fe', '#e3e8fd', '#ffeedd'][i]} />
            <Tick x={35} y={17} r={12} fill={colours[i]} />
            <text x="58" y="22.5" fill="#101735" fontSize="16" fontWeight="620">{t}</text>
            <rect x="150" y="12" width={94 - i * 14} height="10" rx="5" fill="#fff" />
          </g>
        ))}
      </>
    ),
  },
  'support-security': {
    today: (
      <>
        <Pencil bold d={box(40, 18, 156, 114) + box(84, 134, 68, 18) + stroke(58, 156, 180, 156)} />
        <Pencil d={box(52, 30, 132, 88)} />
        <Pencil bold d="M98 48h40M98 102h40M102 49c0 18 14 20 16 26-2 6-16 8-16 26M134 49c0 18-14 20-16 26 2 6 16 8 16 26" />
        <Pencil d="M176 30l-14 16 10 8-15 17M108 96q10-9 20 0M60 44h18M60 56h10" />
      </>
    ),
    after: (
      <>
        <text x="22" y="40" fill="#101735" fontSize="19" fontWeight="680">Step by step</text>
        {three.map((i) => (
          <g key={i}>
            <rect x={22 + i * 82} y={122 - i * 22} width="72" height={48 + i * 22} rx="14" fill={['#e6eafd', '#cfd9fb', 'url(#fx-top)'][i]} />
            <text x={58 + i * 82} y="158" textAnchor="middle" fill={i === 2 ? '#fff' : '#101735'} fontSize="15" fontWeight="640">{['Review', 'Stable', 'Modern'][i]}</text>
          </g>
        ))}
        {three.map((i) => <Tick key={i} x={58 + i * 82} y={106 - i * 22} r={11} fill={colours[i]} />)}
      </>
    ),
  },
}

export function Problems() {
  return (
    <>
      <svg width="0" height="0" className="fix__defs" aria-hidden="true">
        <linearGradient id="fx-top" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2340c8" /><stop offset="1" stopColor="#4a6bee" /></linearGradient>
      </svg>
      <ul className="fix">
        {situations.map((s) => (
          <li key={s.slug}>
            <svg viewBox="0 0 540 250" className="fix__pic" aria-hidden="true">
              <g transform="translate(16 38) rotate(-4 120 95)">
                <rect width="240" height="190" rx="6" className="sk__paper fix__sheet" />
                {pictures[s.slug].today}
              </g>
              <g transform="translate(246 34)">
                <rect width="280" height="190" rx="24" className="fix__card" />
                {pictures[s.slug].after}
              </g>
            </svg>
            <h3>{s.problem}</h3>
            <p>{s.answer}</p>
            <a className="link" href={`/services/${s.slug}`}>{services.find((x) => x.slug === s.slug).name}</a>
          </li>
        ))}
      </ul>
    </>
  )
}
