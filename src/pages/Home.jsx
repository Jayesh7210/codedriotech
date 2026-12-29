import { Arrow, Btn } from '../components/Layout'
import { Backdrop } from '../components/Backdrop'
import { Brief, Conversation, Journey, Network, ServiceExplorer, Turntable } from '../components/Interactive'
import { Lighthouse } from '../components/Lighthouse'

export default function Home() {
  return (
    <>
      <section className="hero">
        <Backdrop set="hero" />
        <div className="wrap hero__in">
          <div className="hero__text">
            <h1>Your <em>Creativity,</em> <br />Our <em>Technology</em></h1>
            <p className="lede">
              CodeDrio Technologies designs, builds and supports custom software, web and mobile apps, and AI tools. We
              also develop products of our own.
            </p>
            <div className="btns">
              <Btn href="/contact">Start a project <Arrow /></Btn>
              <Btn href="/services" tone="line">See our services</Btn>
            </div>
          </div>
          <Turntable />
        </div>
      </section>

      <section className="band" aria-labelledby="svc-h">
        <Backdrop set="a" flip />
        <div className="wrap">
          <h2 id="svc-h" className="sr">What we do</h2>
          <ServiceExplorer />
        </div>
      </section>

      <section className="band band--soft curve" aria-labelledby="sit-h">
        <Backdrop set="b" />
        <div className="wrap">
          <h2 id="sit-h">What is slowing you down?</h2>
          <Conversation />
        </div>
      </section>

      <section className="band band--navy curve" aria-labelledby="sys-h">
        <Backdrop tone="dark" />
        <div className="wrap split">
          <div>
            <h2 id="sys-h">Change it once, see it everywhere</h2>
            <p className="lede">We connect the tools you use around one system, so nobody copies data from one screen to another.</p>
          </div>
          <Network />
        </div>
      </section>

      <section className="band curve" aria-labelledby="how-h">
        <Backdrop set="c" flip />
        <div className="wrap">
          <h2 id="how-h">From first call to daily use</h2>
          <Journey />
          <p className="more"><a className="link" href="/process">See how we work in detail</a></p>
        </div>
      </section>

      <Lighthouse />
      <Brief />
    </>
  )
}
