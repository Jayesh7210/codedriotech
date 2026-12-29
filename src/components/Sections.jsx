import { faqs, pictureOf, services } from '../data/site'
import { Arrow } from './Layout'
import { Backdrop } from './Backdrop'

export function ServiceGrid({ level: H = 'h2', items = services, small }) {
  return (
    <ul className={small ? 'pics pics--small' : 'pics'}>
      {items.map((s) => (
        <li key={s.slug}>
          <a href={`/services/${s.slug}`}>
            <img src={pictureOf(s)} alt="" width="860" height="780" loading="lazy" />
            <H>{s.name} <Arrow /></H>
            <p>{s.short}</p>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Faq() {
  return (
    <section className="band" aria-labelledby="faq-h">
      <Backdrop shape="crest" />
      <div className="wrap narrow">
        <h2 id="faq-h">Common questions</h2>
        <div className="faq">
          {faqs.map((f) => <details key={f.q} name="faq"><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </div>
    </section>
  )
}
