export const stats = [
  { value: '38', label: 'Systems shipped' },
  { value: '99.95%', label: 'Avg. uptime delivered' },
  { value: '12', label: 'Industries served' },
  { value: '6yr', label: 'Studio running' },
]

export const services = [
  {
    tag: 'DISCOVER',
    title: 'Product Strategy',
    desc: 'We map the problem before touching a single tool — user flows, technical constraints, and what "done" actually means for your team.',
  },
  {
    tag: 'BUILD',
    title: 'Engineering',
    desc: 'Full-stack builds on infrastructure that survives contact with real traffic. No throwaway prototypes disguised as products.',
  },
  {
    tag: 'SHIP',
    title: 'Launch & Automate',
    desc: 'CI/CD pipelines, monitoring, and rollback plans set up before launch day, not scrambled together after the first incident.',
  },
  {
    tag: 'LEARN',
    title: 'Iterate',
    desc: 'Dashboards and usage data feed back into the next cycle. Every release is an input, not an endpoint.',
  },
]

export const projects = [
  {
    id: 'p1',
    name: 'Ledgerline',
    category: 'Fintech',
    year: '2025',
    blurb: 'Real-time reconciliation platform for mid-size accounting firms, processing 40k transactions/day.',
    tags: ['React', 'Node', 'PostgreSQL'],
  },
  {
    id: 'p2',
    name: 'Fieldnote',
    category: 'Healthcare',
    year: '2024',
    blurb: 'Offline-first clinical intake app for rural health workers, syncing across intermittent connectivity.',
    tags: ['React Native', 'GraphQL'],
  },
  {
    id: 'p3',
    name: 'Kiln',
    category: 'Developer Tools',
    year: '2024',
    blurb: 'A build-pipeline visualizer that turned a 40-minute CI debugging habit into a 4-minute one.',
    tags: ['TypeScript', 'Docker', 'Go'],
  },
  {
    id: 'p4',
    name: 'Harborlight',
    category: 'Logistics',
    year: '2023',
    blurb: 'Route-optimization dashboard for a regional freight operator, cutting fuel spend by 11%.',
    tags: ['React', 'Python', 'Redis'],
  },
  {
    id: 'p5',
    name: 'Plainstitch',
    category: 'E-commerce',
    year: '2023',
    blurb: 'Headless storefront rebuild for a textile brand, dropping checkout time from 54s to 19s.',
    tags: ['Next.js', 'Stripe'],
  },
  {
    id: 'p6',
    name: 'Meridian',
    category: 'Fintech',
    year: '2022',
    blurb: 'Risk-scoring service backing loan decisions for a regional credit union, still in production today.',
    tags: ['Node', 'PostgreSQL', 'AWS'],
  },
]

export const testimonials = [
  {
    quote: 'They shipped in six weeks what our last agency spent five months scoping.',
    name: 'R. Okonkwo',
    role: 'COO, Ledgerline',
  },
  {
    quote: 'The pipeline they built has caught three production issues before our own team noticed.',
    name: 'M. Haddad',
    role: 'Eng Lead, Kiln',
  },
  {
    quote: "Rare to find a team that pushes back on scope instead of padding it.",
    name: 'S. Whitfield',
    role: 'Founder, Plainstitch',
  },
]

export const faqs = [
  {
    q: 'What size of team do you usually work with?',
    a: 'Most engagements run two to four of us embedded with your existing team for 6–16 weeks. We scale up for larger builds when the scope calls for it.',
  },
  {
    q: 'Do you take on maintenance after launch?',
    a: 'Yes — roughly a third of our work is ongoing retainers for systems we either built or inherited. We\'ll tell you upfront if a retainer isn\'t the right fit.',
  },
  {
    q: 'Can you work with an existing codebase?',
    a: 'Most of the time, yes. We start with a short audit so any assumptions about the codebase are ours to defend, not yours to correct later.',
  },
  {
    q: 'What does a typical first month look like?',
    a: 'Week one is discovery and a written plan. Weeks two through four are the first shippable slice — something real in front of real users, not a slide deck.',
  },
]
