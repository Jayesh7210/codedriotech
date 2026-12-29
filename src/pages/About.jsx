import { principles } from '../data/site'
import { PageHead } from '../components/Layout'
import { Backdrop } from '../components/Backdrop'
import { Brief, Drio } from '../components/Interactive'

export default function About() {
  return (
    <>
      <PageHead
        title="About CodeDrio"
        lede="We are a software development company based in India. We build software for clients, and we build products of our own."
        picture={<Drio />}
      />
      <section className="band" aria-labelledby="who-h">
        <Backdrop shape="rise" flip />
        <div className="wrap split">
          <h2 id="who-h">We know what happens after launch</h2>
          <div className="prose">
            <p>
              Making our own products teaches us about the support questions, the slow page and the update that cannot
              wait. We bring that same care to the software we build for you.
            </p>
            <p>
              Clients come to us with an idea, a process that has outgrown its spreadsheets, or a system that needs
              rescuing. We help them decide what is worth building, then design it, build it and keep it running.
            </p>
          </div>
        </div>
      </section>
      <section className="band band--soft curve" aria-labelledby="pr-h">
        <Backdrop shape="dip" />
        <div className="wrap">
          <h2 id="pr-h">What you can expect from us</h2>
          <ul className="rules">{principles.map((p) => <li key={p.name}><h3>{p.name}</h3><p>{p.text}</p></li>)}</ul>
        </div>
      </section>
      <Brief />
    </>
  )
}
