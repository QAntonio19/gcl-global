// Contenido de la landing "Experience" (editorial brutalista).
// La informacion de servicios es la misma del sitio; el resto es copy de
// portada. Numeros reales (no inventados): 20+ años, 2 oficinas, 4 fases
// inbound, 3 etapas GDD.

export const hero = {
  eyebrow: 'GCL Global — Digital Studio · Orlando',
  // Cada linea se anima por separado (kinetic type).
  lines: ['We build', 'growth', 'engines'],
  accentLine: 1, // "growth" va en naranja
  sub: 'Growth-Driven Design and Inbound Marketing that turn clicks into clients.',
  scroll: 'Scroll',
}

export const manifesto = {
  // Las palabras entre * * se resaltan al scrollear (scrub).
  text: 'We are one of the few digital agencies in Orlando who aspire to become your *partner*, not just a vendor. Tech-savvy experts and artistic designers bond together to turn your dream projects into *measurable growth*.',
}

export const services = [
  {
    n: '01',
    title: 'Growth-Driven Design',
    to: '/growth-driven-design',
    lead: 'A continuous web redesigning process driven by constant data analysis. Reliable month-over-month growth, minimizing the risk of business losses.',
    points: ['Strategy', 'The Launch Pad', 'Continuous Improvement'],
    image: '/images/growth_design_banner-min.jpg',
  },
  {
    n: '02',
    title: 'Inbound Marketing',
    to: '/inbound-marketing',
    lead: 'An empathetic marketing technique that draws visitors in and turns them into promoters. The right content, in the right place, at the right time.',
    points: ['Attract', 'Convert', 'Close', 'Delight'],
    diagram: true, // muestra el diagrama en codigo (no PNG)
  },
]

// Metodologia inbound completa (fase, salto de estado, herramientas).
// La usan los tres tratamientos tipograficos (Home / Studio / Inbound).
export const inboundMethod = {
  chain: ['Strangers', 'Visitors', 'Leads', 'Customers', 'Promoters'],
  phases: [
    { n: '01', title: 'Attract', from: 'Strangers', to: 'Visitors', tools: ['Blogs', 'Keywords', 'Social Publishing'] },
    { n: '02', title: 'Convert', from: 'Visitors', to: 'Leads', tools: ['Forms', 'Calls-To-Action', 'Landing Pages'] },
    { n: '03', title: 'Close', from: 'Leads', to: 'Customers', tools: ['CRM', 'Nurturing Email', 'Automated Workflows'] },
    { n: '04', title: 'Delight', from: 'Customers', to: 'Promoters', tools: ['Surveys', 'Smart Content', 'Social Monitoring'] },
  ],
}

// El metodo inbound de 4 pasos, con descripcion corta.
export const method = [
  { n: '01', title: 'Attract', body: 'Blogs, SEO and social media that reach your buyer personas.' },
  { n: '02', title: 'Convert', body: 'Turn visitors into leads and start the conversation, backed by a CRM.' },
  { n: '03', title: 'Close', body: 'Pipeline management, lead nurturing and scoring to win the deal.' },
  { n: '04', title: 'Delight', body: 'Smart content that keeps clients happy and promoting your brand.' },
]

// Cifras reales del negocio.
export const stats = [
  { value: 20, prefix: '+', suffix: '', label: 'Years of expertise' },
  { value: 2, suffix: '', label: 'Offices · Orlando & San Diego' },
  { value: 4, suffix: '', label: 'Inbound phases' },
  { value: 3, suffix: '', label: 'GDD stages, on repeat' },
]

export const marquee = ['Growth-Driven Design', 'Inbound Marketing', 'SEO', 'Content', 'Web Design', 'Lead Generation']

export const cta = {
  lines: ["Let's", 'talk'],
  sub: 'Tell us about your project. A revenue acceleration specialist will get back to you.',
}
