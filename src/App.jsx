// Small history router. Same-page links (including #hashes) are left to the browser.
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { normalize, resolve } from './routes'
import { Footer, Header } from './components/Layout'

export default function App({ url }) {
  const [path, setPath] = useState(() => normalize(url ?? location.pathname))
  const first = useRef(true)

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a[href]')
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const next = new URL(a.href)
      if (next.origin !== location.origin) return
      const samePage = normalize(next.pathname) === normalize(location.pathname)
      if (samePage && next.hash) return
      e.preventDefault()
      if (!samePage || next.search !== location.search) history.pushState(null, '', next.pathname + next.search + next.hash)
      flushSync(() => setPath(normalize(next.pathname)))
      const target = next.hash && document.getElementById(decodeURIComponent(next.hash.slice(1)))
      if (target) target.scrollIntoView()
      else scrollTo(0, 0)
    }
    // Render synchronously so the browser can restore the scroll position on the right page.
    const onPop = () => flushSync(() => setPath(normalize(location.pathname)))
    document.addEventListener('click', onClick)
    addEventListener('popstate', onPop)
    return () => {
      document.removeEventListener('click', onClick)
      removeEventListener('popstate', onPop)
    }
  }, [])

  const { Page, props, title, description } = resolve(path)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', new URL(path, location.origin).href)
    document.getElementById('main')?.focus({ preventScroll: true }) // announces the new page
  }, [path, title, description])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={path} />
      <main id="main" tabIndex={-1}><Page key={path} {...props} /></main>
      <Footer />
    </>
  )
}
