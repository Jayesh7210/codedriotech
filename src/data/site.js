// Every visible string that is likely to change lives here.
// Owner should confirm: location, reply time, and the service and technology lists.

export const site = {
  name: 'CodeDrio Technologies',
  url: 'https://codedrio.co.in',
  email: 'codedriotech@gmail.com',
  location: 'Based in India, working with clients in any time zone.',
  replyTime: 'We reply within one working day.',
  description:
    'CodeDrio Technologies is a software development company. We design, build and support custom software, web apps, mobile apps, AI tools and cloud systems.',
}

export const services = [
  {
    slug: 'custom-software',
    name: 'Custom software development',
    short: 'Business systems built around the way your team already works.',
    lede: 'When off-the-shelf tools almost fit but never quite do, we build the system that does: one place for your data, your rules and your people.',
    when: [
      'Important work lives in spreadsheets and chat messages',
      'Staff type the same data into two or three systems',
      'An old system still runs the business and nobody wants to touch it',
    ],
    deliver: [
      'ERP, CRM, inventory, booking and billing systems',
      'Admin panels with roles and permissions',
      'Approval workflows, reports and exports',
      'Careful migration of your existing data',
      'Documentation and training for your team',
    ],
    stack: ['Node.js', 'Python', 'Go', 'PostgreSQL', 'React'],
  },
  {
    slug: 'web-development',
    name: 'Web development',
    short: 'Websites, portals and web apps that load fast and are easy to update.',
    lede: 'From a company website to a full customer portal, we build for the web with speed, search visibility and accessibility planned from the start.',
    when: [
      'Your website no longer represents the company you have become',
      'Customers phone to ask for things they could do online',
      'You have an idea for an online product and need a first version',
    ],
    deliver: [
      'Company websites and landing pages',
      'Customer, partner and staff portals',
      'Online stores with payment and delivery integration',
      'SaaS products, from first version to scale',
      'Search engine basics, analytics and accessibility checks',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  },
  {
    slug: 'mobile-apps',
    name: 'Mobile app development',
    short: 'Android and iOS apps from one codebase, tested on real phones.',
    lede: 'One codebase, two platforms. We build apps that stay quick on everyday phones and keep working when the connection does not.',
    when: [
      'Your team works in the field, away from a desk',
      'Customers come back often enough to want an app',
      'You maintain separate Android and iOS apps and pay for both',
    ],
    deliver: [
      'Android and iOS apps in React Native',
      'Offline use with background sync',
      'Push notifications, maps, camera and payments',
      'Google Play and App Store submission',
      'Crash reporting and update releases',
    ],
    stack: ['React Native', 'TypeScript', 'Firebase', 'SQLite'],
  },
  {
    slug: 'ai-automation',
    name: 'AI and automation',
    short: 'Assistants and automations that take repetitive work off your team.',
    lede: 'We connect AI to your documents, data and tools, then test it like any other software so you know how often it is right before customers do.',
    when: [
      'Your team answers the same questions every day',
      'People read documents only to copy a few fields out of them',
      'You tried an AI tool, but it does not know your business',
    ],
    deliver: [
      'Chat assistants that answer from your own documents',
      'Data extraction from invoices, forms and email',
      'AI agents that act in your systems, within set permissions',
      'Workflow automation between the tools you already use',
      'Accuracy tests and cost limits',
    ],
    stack: ['Python', 'TypeScript', 'LLM APIs', 'pgvector'],
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud and DevOps',
    short: 'Hosting, releases and monitoring you do not have to worry about.',
    lede: 'We set up cloud infrastructure that is written down as code, released by pipeline and watched by alerts, on AWS, Google Cloud or Azure.',
    when: [
      'Releases are manual, risky and done late at night',
      'The cloud bill grows and nobody can explain why',
      'You find out about downtime from your customers',
    ],
    deliver: [
      'Cloud setup and migration',
      'Automated build, test and release pipelines',
      'Backups with tested restores',
      'Monitoring, alerts and clear runbooks',
      'Cost reviews and right-sizing',
    ],
    stack: ['AWS', 'Google Cloud', 'Azure', 'Docker', 'Terraform'],
  },
  {
    slug: 'ui-ux-design',
    name: 'UI and UX design',
    short: 'Screens people understand the first time they use them.',
    lede: 'We design with the people who will use the software, and test a clickable prototype before anyone writes production code.',
    when: [
      'New staff need weeks of training to use your system',
      'Visitors sign up and then stop at the same step',
      'You need to show investors or managers something real',
    ],
    deliver: [
      'User interviews and task flows',
      'Wireframes and clickable prototypes',
      'Interface design for web and mobile',
      'A reusable component library',
      'Handover that developers can build from',
    ],
    stack: ['Figma', 'Design systems', 'WCAG 2.2'],
  },
  {
    slug: 'integrations-data',
    name: 'Integrations and data',
    short: 'Your tools connected, and reports built from one set of numbers.',
    lede: 'We connect the systems you already pay for and bring their data together, so every team works from the same figures.',
    when: [
      'Two departments report two different totals',
      'Someone exports and re-imports files every week',
      'Your software has no connection to payments or accounting',
    ],
    deliver: [
      'API design and development',
      'Payment, accounting, messaging and shipping integrations',
      'Data pipelines and a central database for reporting',
      'Dashboards for daily decisions',
      'Checks that flag missing or wrong data',
    ],
    stack: ['REST', 'GraphQL', 'Kafka', 'PostgreSQL', 'ClickHouse'],
  },
  {
    slug: 'support-security',
    name: 'Support and security',
    short: 'Maintenance, fixes and security work for software already in use.',
    lede: 'Software needs care after launch. We look after systems we built, and can take over ones we did not.',
    when: [
      'The original developer is no longer available',
      'Updates have been put off because something might break',
      'A customer or auditor is asking security questions',
    ],
    deliver: [
      'Code and security review with a written report',
      'Bug fixes, updates and small improvements',
      'Performance tuning',
      'Access control, single sign-on and audit logs',
      'Fixes for penetration test findings',
    ],
    stack: ['OWASP ASVS', 'OIDC', 'Sentry', 'Grafana'],
  },
]

// Each service has a rendered picture named after its slug.
export const pictureOf = (service) => `/img/services/${service.slug}.webp`

// Your own products. While this list is empty the Products page is not built, not linked and
// not in the sitemap. Add one entry and all three switch on at the next build:
// {
//   name: 'Product name',
//   tagline: 'One line: what it does and for whom.',
//   text: 'Two or three sentences.',
//   features: ['First feature', 'Second feature', 'Third feature'],
//   url: 'https://…',               // optional: product website
//   image: '/img/product.webp',     // optional: 1200 x 800 screenshot in public/img
// }
export const products = []

export const process = [
  {
    name: 'Understand',
    text: 'We start with a 30 minute call, then talk to the people who will use the software and look at what you use today.',
    get: 'A written plan and estimate, yours to keep either way',
  },
  {
    name: 'Design',
    text: 'We turn the plan into screens you can click through, and change them while changes are still cheap.',
    get: 'A clickable prototype you have approved',
  },
  {
    name: 'Build',
    text: 'We work in short cycles and show you working software every week. The code lives in your repository from the first commit.',
    get: 'A demo every week and access to all the code',
  },
  {
    name: 'Launch',
    text: 'We test, move your data, train your team and release in steps, with a way back if something is not right.',
    get: 'Live software and a trained team',
  },
  {
    name: 'Support',
    text: 'We monitor the system, fix problems and keep improving it, or hand it over so your own team can.',
    get: 'Monitoring, updates and a clear handover',
  },
]

export const situations = [
  { problem: 'We run everything on spreadsheets.', answer: 'We would move it into one system with logins, roles, history and reports. Your existing data comes with you.', slug: 'custom-software' },
  { problem: 'Customers keep calling to ask where their order is.', answer: 'Give them a portal or app where they can see it themselves. Your team gets its phone time back.', slug: 'web-development' },
  { problem: 'Our team loses hours to copying data.', answer: 'That is a good job for automation: it reads the data, checks it and files it, and asks a person when it is unsure.', slug: 'ai-automation' },
  { problem: 'Our old software is slow and the developer has left.', answer: 'We start with a review, get it stable, then plan how to modernise it step by step while you keep working.', slug: 'support-security' },
]

// The project sentence at the end of each page. `text` completes the sentence.
export const stages = [
  { id: 'idea', text: 'only an idea so far' },
  { id: 'manual', text: 'spreadsheets and manual work' },
  { id: 'design', text: 'a design or a written spec' },
  { id: 'live', text: 'software that needs improving' },
]
export const timings = [
  { id: 'now', text: 'as soon as possible' },
  { id: 'quarter', text: 'in the next three months' },
  { id: 'later', text: 'later, we are still exploring' },
]

// Every screen and tool that shares one system, clockwise from the top.
export const connected = [
  { name: 'Website', event: 'A customer places an order on the website.' },
  { name: 'Mobile app', event: 'A driver marks a delivery done in the app.' },
  { name: 'Payments', event: 'A payment comes in.' },
  { name: 'Accounting', event: 'An invoice is approved in accounting.' },
  { name: 'Messages', event: 'A customer replies to a message.' },
  { name: 'Reports', event: 'A manager opens the sales report.' },
  { name: 'Admin panel', event: 'Your team changes a price in the admin panel.' },
]

// Named beside the lighthouse on the home page. Each one also appears in a service's stack above.
export const technologies = ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Python', 'React Native', 'AWS', 'Docker', 'GraphQL']

export const principles = [
  { name: 'Your code, from day one', text: 'Work happens in your repository. You can read every change as it is made.' },
  { name: 'Plain language', text: 'You get straight answers about time, cost and risk, without the jargon.' },
  { name: 'Working software every week', text: 'Progress is something you can click on, not a percentage in a report.' },
  { name: 'Proven technology', text: 'We choose tools that are well supported and easy to hire for, so you are never locked in to us.' },
]

export const faqs = [
  { q: 'How much does a project cost?', a: 'It depends on the scope. After the first call we write a plan with an estimate, so you know the cost before any development starts.' },
  { q: 'How long does it take?', a: 'That depends on size, and the plan includes a timeline. We usually suggest releasing a small, useful first version early and building on it.' },
  { q: 'Can you take over software someone else built?', a: 'Yes. We begin with a review of the code, hosting and security, then tell you what to keep, fix or replace.' },
  { q: 'Who owns the code?', a: 'The code is kept in your repository from the first commit, so you always have it.' },
  { q: 'Do you support software after launch?', a: 'Yes. We can monitor and maintain it, or hand it over to your own team with documentation.' },
]

export const nav = [
  { path: '/services', label: 'Services' },
  ...(products.length ? [{ path: '/products', label: 'Products' }] : []),
  { path: '/process', label: 'How we work' },
  { path: '/about', label: 'About' },
]
