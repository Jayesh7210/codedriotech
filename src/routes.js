// One table of routes: page component, props and head metadata. Used by the client and the prerender.
import { products, services, site } from './data/site'
import Home from './pages/Home'
import Services from './pages/Services'
import Service from './pages/Service'
import Products from './pages/Products'
import Process from './pages/Process'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const titled = (t) => `${t} | ${site.name}`

export const routes = {
  '/': { Page: Home, title: `${site.name} | Software development company`, description: site.description },
  '/services': {
    Page: Services,
    title: titled('Services'),
    description: 'Custom software, web and mobile apps, AI and automation, cloud, design, integrations, and support for software already in use.',
  },
  ...Object.fromEntries(services.map((s) => [
    `/services/${s.slug}`,
    { Page: Service, props: { service: s }, title: titled(s.name), description: s.lede },
  ])),
  ...(products.length ? {
    '/products': { Page: Products, title: titled('Products'), description: `Software products made by ${site.name}: ${products.map((p) => p.name).join(', ')}.` },
  } : {}),
  '/process': {
    Page: Process,
    title: titled('How we work'),
    description: 'Understand, design, build, launch, support. What happens at each step of a software project and what you receive.',
  },
  '/about': {
    Page: About,
    title: titled('About'),
    description: 'CodeDrio Technologies is a software development company based in India. We build software for clients and products of our own.',
  },
  '/contact': {
    Page: Contact,
    title: titled('Contact'),
    description: 'Tell us what you need. We reply within one working day, and the first call is a 30 minute conversation about the problem.',
  },
}

export const notFound = {
  Page: NotFound,
  title: titled('Page not found'),
  description: 'This page does not exist.',
}

export const normalize = (p) => p.replace(/\/+$/, '') || '/'
export const resolve = (p) => (Object.hasOwn(routes, p) ? routes[p] : notFound)
