import { process } from '../data/site'
import { PageHead } from '../components/Layout'
import { Backdrop } from '../components/Backdrop'
import { Brief } from '../components/Interactive'
import { Faq } from '../components/Sections'

export default function Process() {
  return (
    <>
      <PageHead title="How we work" lede="Five steps, with something in your hands at the end of each one. You always know what comes next." />
      <section className="band band--first" aria-label="Project steps">
        <Backdrop shape="crest" flip />
        <div className="wrap">
          <ol className="road">
            {process.map((p, i) => (
              <li key={p.name}>
                {i < process.length - 1 && (
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={i % 2 ? 'M100 0 C100 55 0 45 0 100' : 'M0 0 C0 55 100 45 100 100'} /></svg>
                )}
                <div className="road__text">
                  <h2>{p.name}</h2>
                  <p>{p.text}</p>
                  <p className="road__get"><strong>You receive</strong> {p.get.charAt(0).toLowerCase() + p.get.slice(1)}.</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Faq />
      <Brief />
    </>
  )
}
