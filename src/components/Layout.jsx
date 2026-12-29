import { useEffect, useRef, useState } from 'react'
import { nav, services, site } from '../data/site'
import { Backdrop } from './Backdrop'

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M2.5 8h10.5M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Btn({ href, tone = 'primary', children, ...rest }) {
  const Tag = href ? 'a' : 'button'
  return <Tag href={href} className={`btn btn--${tone}`} {...rest}>{children}</Tag>
}

/** Top of every inner page. */
export function PageHead({ title, lede, parent, picture, children }) {
  return (
    <header className={picture ? 'pagehead pagehead--pic' : 'pagehead'}>
      <Backdrop set={picture ? 'hero' : 'page'} />
      <div className="wrap pagehead__in">
        <div>
          {parent && <p className="pagehead__up"><a className="link" href={parent.path}>{parent.label}</a></p>}
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
          {children}
        </div>
        {picture}
      </div>
    </header>
  )
}

const Brand = () => (
  <a className="brand" href="/">
    <img src="/img/mark.webp" alt="" width="160" height="159" />
    <span>CodeDrio <span className="brand__sub">Technologies</span></span>
  </a>
)

export function Header({ path }) {
  const [openOn, setOpenOn] = useState(null) // the path the menu was opened on, so navigating closes it
  const open = openOn === path
  const btn = useRef(null)
  const current = (p) => (path === p ? 'page' : path.startsWith(`${p}/`) ? 'true' : undefined)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') { setOpenOn(null); btn.current?.focus() } }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open])

  // Over a dark section the glass turns dark and its text white.
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const under = new Set()
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? under.add(e.target) : under.delete(e.target)))
      setDark(under.size > 0)
    }, { rootMargin: '-5% 0px -94% 0px' }) // a thin line across the middle of the header
    document.querySelectorAll('.band--navy, .brief, .ftr').forEach((el) => seen.observe(el))
    return () => seen.disconnect()
  }, [path])

  const shine = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  }

  return (
    <header className={dark ? 'hdr hdr--dark' : 'hdr'}>
      <div className="hdr__in" onPointerMove={shine}>
        <Brand />
        <button ref={btn} className="hdr__toggle" aria-expanded={open} aria-controls="nav" onClick={() => setOpenOn(open ? null : path)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className="hdr__nav" data-open={open || undefined} aria-label="Main" onClick={(e) => { if (e.target.closest('a')) setOpenOn(null) }}>
          <ul>
            {nav.map((n) => <li key={n.path}><a href={n.path} aria-current={current(n.path)}>{n.label}</a></li>)}
          </ul>
          <Btn href="/contact">Contact us</Btn>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__in">
        <div className="ftr__about">
          <Brand />
          <p>Software development company. {site.location}</p>
          <p><a className="ftr__mail" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <nav aria-label="Services" className="ftr__services">
          <h2>Services</h2>
          <ul>{services.map((s) => <li key={s.slug}><a href={`/services/${s.slug}`}>{s.name}</a></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            {[...nav, { path: '/contact', label: 'Contact' }].map((n) => <li key={n.path}><a href={n.path}>{n.label}</a></li>)}
          </ul>
        </nav>
      </div>
      <p className="wrap ftr__legal">© 2026 {site.name}</p>
    </footer>
  )
}
