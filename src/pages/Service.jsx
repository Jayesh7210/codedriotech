import { pictureOf, services } from '../data/site'
import { Arrow, Btn, PageHead } from '../components/Layout'
import { Backdrop } from '../components/Backdrop'
import { Brief } from '../components/Interactive'
import { ServiceGrid } from '../components/Sections'

export default function Service({ service: s }) {
  const i = services.indexOf(s)
  const others = [1, 2, 3, 4].map((n) => services[(i + n) % services.length])
  return (
    <>
      <PageHead
        title={s.name}
        lede={s.lede}
        parent={{ path: '/services', label: 'All services' }}
        picture={<div className="pagehead__pic"><img src={pictureOf(s)} alt="" width="860" height="780" fetchPriority="high" /></div>}
      >
        <div className="btns"><Btn href={`/contact?service=${s.slug}`}>Discuss your project <Arrow /></Btn></div>
      </PageHead>
      <section className="band" aria-labelledby="when-h">
        <Backdrop shape="rise" flip />
        <div className="wrap">
          <h2 id="when-h">When it helps</h2>
          <ul className="when">{s.when.map((w) => <li key={w}>{w}</li>)}</ul>
        </div>
      </section>
      <section className="band band--soft curve" aria-labelledby="get-h">
        <Backdrop shape="dip" />
        <div className="wrap split">
          <h2 id="get-h">What we deliver</h2>
          <ul className="ticks">{s.deliver.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </section>
      <section className="band curve" aria-labelledby="tech-h">
        <Backdrop flip />
        <div className="wrap split">
          <h2 id="tech-h">Technology we use</h2>
          <div>
            <ul className="tags">{s.stack.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="note">Already using something else? We can work with your existing setup.</p>
          </div>
        </div>
      </section>
      <section className="band band--tight" aria-labelledby="more-h">
        <div className="wrap">
          <h2 id="more-h">Goes well with</h2>
          <ServiceGrid items={others} level="h3" small />
        </div>
      </section>
      <Brief service={s} />
    </>
  )
}
