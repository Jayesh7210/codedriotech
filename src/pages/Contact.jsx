import { useEffect, useRef, useState } from 'react'
import { services, site, stages, timings } from '../data/site'
import { Arrow, Btn, PageHead } from '../components/Layout'
import { Backdrop } from '../components/Backdrop'

export default function Contact() {
  const [status, setStatus] = useState('')
  const topic = useRef(null)
  const message = useRef(null)

  // Service pages link here as ?service=slug; the project sentence adds &stage= and &when=.
  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const s = services.find((x) => x.slug === q.get('service'))
    if (s) topic.current.value = s.name
    const stage = stages.find((x) => x.id === q.get('stage'))
    const when = timings.find((x) => x.id === q.get('when'))
    if (stage && when && !message.current.value) message.current.value = `Today we have ${stage.text}. We want to start ${when.text}.\n\n`
  }, [])

  // No backend: the form writes the email and opens the visitor's mail app.
  const submit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = [
      `Name: ${f.get('name')}`,
      `Email: ${f.get('email')}`,
      ...(f.get('company') ? [`Company: ${f.get('company')}`] : []),
      `About: ${f.get('topic')}`,
      '',
      f.get('message'),
    ].join('\n')
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project: ${f.get('topic')}`)}&body=${encodeURIComponent(body)}`
    setStatus(`Your email app should now be open with the message ready to send. If it is not, write to ${site.email}.`)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setStatus('Email address copied.')
    } catch {
      setStatus(`Could not copy. The address is ${site.email}.`)
    }
  }

  return (
    <>
      <PageHead title="Contact us" lede="Tell us what you need, what you use today and when you need it. A few sentences are enough to start." />
      <section className="band band--first">
        <Backdrop shape="crest" flip />
        <div className="wrap contact">
          <form className="form" onSubmit={submit} aria-labelledby="form-h">
            <h2 id="form-h">Describe your project</h2>
            <div className="field"><label htmlFor="f-name">Your name</label><input id="f-name" name="name" required autoComplete="name" /></div>
            <div className="field"><label htmlFor="f-email">Your email</label><input id="f-email" name="email" type="email" required autoComplete="email" /></div>
            <div className="field"><label htmlFor="f-company">Company (optional)</label><input id="f-company" name="company" autoComplete="organization" /></div>
            <div className="field">
              <label htmlFor="f-topic">What do you need?</label>
              <select id="f-topic" name="topic" ref={topic}>
                {services.map((s) => <option key={s.slug}>{s.name}</option>)}
                <option>Something else</option>
              </select>
            </div>
            <div className="field field--wide"><label htmlFor="f-msg">Your message</label><textarea id="f-msg" name="message" rows={6} required ref={message} /></div>
            <div className="field--wide">
              <Btn type="submit">Write the email <Arrow /></Btn>
              <p className="note">This opens your email app with the message filled in. Nothing is stored on this site.</p>
              <p className="form__status" role="status">{status}</p>
            </div>
          </form>
          <aside className="direct">
            <h2>Email us directly</h2>
            <p><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
            <Btn type="button" tone="line" onClick={copy}>Copy address</Btn>
            <h2>What happens next</h2>
            <ol>
              <li>{site.replyTime}</li>
              <li>We have a 30 minute call to understand the problem.</li>
              <li>You receive a written plan and estimate, yours to keep either way.</li>
            </ol>
          </aside>
        </div>
      </section>
    </>
  )
}
