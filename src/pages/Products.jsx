import { products } from '../data/site'
import { Arrow, Btn, PageHead } from '../components/Layout'
import { Backdrop } from '../components/Backdrop'
import { Brief, Tilt } from '../components/Interactive'

export default function Products() {
  return (
    <>
      <PageHead title="Products" lede="Alongside client work, we build and run software of our own." />
      {products.map((p) => (
        <section key={p.name} className="band">
          <Backdrop set="a" />
          <div className="wrap product">
            <div>
              <h2>{p.name}</h2>
              <p className="lede">{p.tagline}</p>
              <p>{p.text}</p>
              <div className="btns">
                {p.url && <Btn href={p.url}>Visit {p.name} <Arrow /></Btn>}
                <Btn href="/contact" tone="line">Ask for a demo</Btn>
              </div>
            </div>
            {p.image && <Tilt><img src={p.image} alt={`Screenshot of ${p.name}`} width="1200" height="800" loading="lazy" /></Tilt>}
            <ul className="ticks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </section>
      ))}
      <Brief />
    </>
  )
}
