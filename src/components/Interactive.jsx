// Everything on the site that responds to the visitor. Each piece is readable before JavaScript runs.
import { useId, useState } from 'react'
import { pictureOf, services, stages, timings } from '../data/site'
import { Arrow } from './Layout'
import { Backdrop } from './Backdrop'

/** All eight services with their pictures; the one under the pointer or focus is shown large. */
export function ServiceExplorer() {
  const [on, setOn] = useState(0)
  const s = services[on]
  return (
    <div className="explore">
      <ul className="explore__list">
        {services.map((x, i) => (
          <li key={x.slug}>
            <a href={`/services/${x.slug}`} data-on={i === on || undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOn(i) }} onFocus={() => setOn(i)}>
              <img src={pictureOf(x)} alt="" width="860" height="780" loading="lazy" />
              <span><strong>{x.name}</strong> <span className="explore__short">{x.short}</span></span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
      <div className="explore__stage" aria-hidden="true">
        <div className="explore__shape">
          {services.map((x, i) => <img key={x.slug} src={pictureOf(x)} alt="" width="860" height="780" loading="lazy" data-on={i === on || undefined} />)}
        </div>
        <div className="explore__card">
          <p>{s.short}</p>
          <ul>{s.stack.slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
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
    <div className="drio">
      <button type="button" className="drio__btn" onClick={() => setN((n + 1) % say.length)} aria-label="Say hello to Drio, the CodeDrio robot mascot">
        <img src="/img/drio.webp" alt="" width="582" height="900" />
      </button>
      <p className="bubble drio__say" role="status">{say[n]}</p>
    </div>
  )
}
