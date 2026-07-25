// Contenido real del sitio, extraido literalmente del markup original de
// WordPress (en ingles, como el sitio). Las paginas reescritas a mano consumen
// esto; asi el JSX queda estructural y el texto vive en un solo sitio.

export const company = {
  name: 'GCL Global',
  phone: '+1 (321) 663-5184',
  phoneHref: 'tel:+13216635184',
  email: 'info@gcl-global.com',
  whatsapp: 'https://api.whatsapp.com/send?phone=3216635184',
  location: 'Orlando, Florida (USA)',
  about:
    'GCL Global excels at handling challenging projects which demand innovative designs, extensive marketing strategies and creative development. We aspire to cater unlimited customized possibilities to every client.',
}

// Widgets del pie (estaban en el markup original, dentro de <main>).
export const footer = {
  recentPosts: [
    { slug: 'wave-of-social-media-overwhelms-digital-marketing-in-2018', title: 'Wave of Social Media Overwhelms Digital Marketing in 2018!', date: 'March 30, 2018' },
    { slug: 'how-can-a-growth-driven-design-optimize-your-website', title: 'How Can A Growth-Driven Design Optimize Your Website?', date: 'March 30, 2018' },
    { slug: 'inbound-marketing-a-coming-of-age-technique-loved-by-all', title: "Inbound Marketing: A 'Coming-of-Age' Technique Loved by All!", date: 'March 30, 2018' },
  ],
  whyChooseUs: ['Client Wishlist', 'Think To Create', 'Strategizing For More', 'Winning Approach', 'Effectual Productivity'],
}

export const home = {
  services: [
    {
      n: '01',
      title: 'Growth Driven Design',
      to: '/growth-driven-design',
      image: '/images/why-work-us-min.png',
      body: 'Our GDD model executes a website launch efficiently and then implements processes to periodically modify website attributes based on user data derived from performance analysis. A new revolution for your website design and web content marketing.',
    },
    {
      n: '02',
      title: 'Inbound Marketing',
      to: '/inbound-marketing',
      diagram: true, // muestra el diagrama en codigo (no PNG)
      body: "GCL's inbound marketing module follows a 4-phased methodology of captivating, engaging, retaining and delighting your clients. A proven framework created to increase your online market visibility by adding value to every experience.",
    },
  ],
  whoWeAre: {
    videoImage: '/images/video-img-min.jpg',
    videoId: 'aXYpvSg5PkA',
    paragraphs: [
      'We are one of the few digital agencies in Orlando who aspire to become your partner and not just business associates. Our team of tech-savvy experts, creative digital masterminds and artistic web designers bond together to transform your dream projects into reality.',
      'Executing high-valued projects with optimum results is one of our brand highlights. We show you how to make the most out of GDD and Inbound Marketing services so that you know your future roadmap.',
    ],
  },
  whyWork: {
    image: '/images/why-work-us-min.png',
    paragraphs: [
      'We, at GCL Global, consist of a comprehensive team of skilled analysts and inspired designers supporting multiple project needs for our loyal customer base at Orlando. Our team intends to focus on what you want from your online marketing project.',
      'We handle high value and large sized projects with expertise, courtesy our 20+ years of experience in project management and execution.',
    ],
    pillars: [
      { n: '01', img: '/images/why1-min.png', title: 'Client Wish List', body: 'We strive to understand your desire focusing on what you want and how you wish to implement it.' },
      { n: '02', img: '/images/why2-min.png', title: 'Think To Create', body: 'We put forward our thoughts along with your plans to create a quality web-design project.' },
      { n: '03', img: '/images/why3-min.png', title: 'Strategizing For More', body: 'For clients who need more than just the basics, our experts formulate customized strategies.' },
      { n: '04', img: '/images/why4-min.png', title: 'Winning Approach', body: 'We design gripping websites to win more customers and retain them with high quality user experience.' },
      { n: '05', img: '/images/why5-min.png', title: 'Effectual Productivity', body: 'We endeavor to yield long-lasting productive results building brand efficiency.' },
    ],
  },
  cta: {
    eyebrow: 'Learn how to create a powerful',
    title: 'Revenue Growth Plan',
    button: 'Schedule a conversation with a revenue acceleration specialist',
    to: '/contact-us',
  },
}

export const gdd = {
  hero: {
    eyebrow: 'Growth Driven Design',
    title: 'Smart & Spontaneous Web Design',
    text: 'Growth-Driven Design builds steady business growth by combining varied concepts into an all-inclusive approach to effective web design.',
    image: '/images/growth_design_banner-min.jpg',
  },
  intro: {
    eyebrow: 'Welcome to',
    title: 'Growth-Driven Design: the new-age guide',
    body: 'Growth-driven design is a continuous web redesigning process, implementing solutions derived from constant data analysis, minimizing the chance of potential business losses. It is an investment that produces reliable month-over-month growth: your website becomes stronger as you measure, iterate and act.',
  },
  stages: [
    { n: '01', img: '/images/how-it-img-01-min.png', title: 'Strategy', body: 'Understand everything you need to know about your visitor world. This helps you relate your website designs to solve client issues in an empathetic way.' },
    { n: '02', img: '/images/how-it-img-02-min.png', title: 'The Launch Pad', body: 'Create a mini version of your actual website. With your strategies laid out, you launch a not-yet-finalized site to see how it performs and learn which key areas your clients respond to.' },
    { n: '03', img: '/images/how-it-img-03-min.png', title: 'Continuous Improvement', body: 'Once the Launchpad website runs you get a database to learn from and adapt newer iterations, giving you a roadmap to a successful website.' },
  ],
  roi: {
    eyebrow: 'Develop a solid ROI',
    title: 'Invest in the growth of your business',
    image: '/images/TraditionalvsGDD-GCL-Global.jpg',
    body: 'As the graph shows, Growth-Driven Design is an upbeat way to perk up your website. The impact it creates within 2 to 3 months is far greater than launching a new site every 1.5 to 2 years the traditional way. GDD is an ever-rising curve, promising higher visitor turnout and a boost never seen before.',
  },
  cta: { eyebrow: 'Plan your business with us', title: 'Ready to build a website that keeps growing?', button: 'Talk with our revenue acceleration expert', to: '/contact-us' },
}

export const inbound = {
  hero: {
    eyebrow: 'Inbound Marketing',
    title: 'Marketing that customers love',
    text: 'An empathetic marketing technique that connects with your customers and makes your marketing more relevant and helpful.',
    image: '/images/growth_design_banner-min.jpg',
  },
  intro: {
    eyebrow: 'The idea',
    title: 'Publishing epic content in the right place at the right time',
    body: 'Where strangers become customers and promoters of your business. We make sure your business attracts and appeals, creating a loyal customer base through content, SEO and social media.',
    image: '/images/content-circle-min.png',
  },
  compare: {
    title: 'How inbound differs from traditional marketing',
    old: { label: 'Traditional', items: ['Cold Calling', 'Cold Emails (SPAM)', 'Interruptive Ads', 'Marketer-Centric'] },
    neu: { label: 'Inbound', items: ['SEO', 'Blogging', 'Attraction', 'Customer-Centric'] },
  },
  methodology: [
    { n: '01', img: '/images/attract-img-min.png', title: 'Attract', body: 'Draw the right traffic with the right content: blogs, SEO and social media that reach your buyer personas.' },
    { n: '02', img: '/images/convert_img-min.png', title: 'Convert', body: 'Turn visitors into leads by gathering contact details and starting a conversation backed by a CRM.' },
    { n: '03', img: '/images/close_img-min.png', title: 'Close', body: 'Turn leads into customers with pipeline management, lead nurturing, emailing and lead scoring.' },
    { n: '04', img: '/images/delight_img-min.png', title: 'Delight', body: 'Keep engaging with smart content. The happier your clients, the more they promote your brand.' },
  ],
  services: [
    'Buyer Persona Development', 'Keyword Research', 'SEO Strategy', 'Paid Advertising',
    'Content Offers', 'Landing Pages', 'Custom Calls To Action', 'Website Design',
    'Lead Nurturing', 'Email Marketing', 'CRM Implementation', 'Monthly Reporting',
  ],
  cta: { eyebrow: 'Get a 30-min strategy consultation', title: 'Ready for more business prospects and clients?', button: 'My 30-minute strategy call', to: '/contact-us' },
}

export const posts = [
  {
    slug: 'wave-of-social-media-overwhelms-digital-marketing-in-2018',
    title: 'Wave of Social Media Overwhelms Digital Marketing in 2018!',
    date: 'March 30, 2018',
    banner: '/images/anlis-bg-min.jpg',
    body: [
      { type: 'p', text: 'For the last decade we all have been seeing how social media giants like Facebook and Twitter have become the new marketing obsession for digital marketeers. Social media platforms are the rulers of the digital marketing kingdom now, and their power keeps growing every year. How?' },
      { type: 'p', text: "Let's find out." },
      { type: 'h2', text: 'What does 2018 hold for digital marketeers?' },
      { type: 'list', items: [
        'Increased video watching. Every platform is bursting with video content that goes viral almost instantly. Video is the easiest way to convey your message across Facebook, Instagram, WhatsApp and more.',
        'Ephemeral content. Snapchat, Instagram and Facebook stories need relevant content for your brand. You can win or lose with your story designs.',
        'Slowing down of influencer marketing. Brands generate more organic content to reach the market intensely online.',
        'Native ads become dominant. Reports say vernacular ads will surpass English advertising, and native ads prove cost effective.',
        'Content marketing. Interactive content plays a major role in every customer journey.',
        'Lead scoring prediction soars. Behaviour-based tools ensure better market functioning.',
      ] },
      { type: 'h2', text: 'What else to expect in 2018?' },
      { type: 'p', text: 'Facebook becomes a new marketing weapon and LinkedIn gives prominence to leadership. Facebook Messenger keeps gaining opening rate as local brands adopt Facebook marketing, and LinkedIn becomes an ideal platform for B2B lead generation.' },
      { type: 'p', text: 'So gear up for a roller-coaster ride as you put your best foot forward in the dynamic digital maze.' },
    ],
  },
  {
    slug: 'how-can-a-growth-driven-design-optimize-your-website',
    title: 'How Can A Growth-Driven Design Optimize Your Website?',
    date: 'March 30, 2018',
    banner: '/images/growth_design_banner-min.jpg',
    body: [
      { type: 'p', text: "It's time you stopped chasing another redesign that gives you a dry makeover not worth the investment. Before jumping off the cliff, get to know a reliable module: Growth-Driven Design." },
      { type: 'h2', text: 'What and why?' },
      { type: 'p', text: 'The GDD model is smarter than the traditional approach. It sets your website live fast and then tests and iterates on a month-over-month basis: test, learn, adapt.' },
      { type: 'list', items: [
        'Strategy. Understand everything about your visitor world to solve client issues empathetically.',
        'Launchpad. Launch a not-yet-finalized site to see how it performs and learn which areas clients respond to.',
        'Continuous improvement. Learn from the data and adapt newer iterations for a successful website.',
      ] },
      { type: 'h2', text: 'A string of benefits' },
      { type: 'list', items: [
        'Lower initial cost, spread over planning, launching and monthly improvements.',
        'Data-driven monthly decisions that help you avoid major setbacks.',
        'Shorter project timelines by focusing on value-driven core elements.',
      ] },
      { type: 'p', text: 'Your website will grow if you choose the right option at the right time. A decision made right today yields a fruit tomorrow.' },
    ],
  },
  {
    slug: 'inbound-marketing-a-coming-of-age-technique-loved-by-all',
    title: "Inbound Marketing: A 'Coming-of-Age' Technique Loved by All!",
    date: 'March 30, 2018',
    banner: '/images/ibmm_img-min.png',
    body: [
      { type: 'p', text: 'Inbound Marketing is the hottest word circulating worldwide. If you plan to thrive in any niche market, read on.' },
      { type: 'h2', text: 'What is inbound marketing about?' },
      { type: 'p', text: 'It is an efficient relationship-building strategy where interaction with customers is organic. It draws visitors to your website and turns them into prospects, customers and promoters through SEO, social media and content marketing.' },
      { type: 'h2', text: 'Four steps to win your customers' },
      { type: 'list', items: [
        'Attract visitors with quality content, blogs, SEO and social media aimed at your buyer personas.',
        'Interact with interested strangers and gather their contact details for future reference.',
        'Nurture prospects with pipeline management and lead scoring to retain a loyal base.',
        'Delight customers so they spread your goodwill and enhance your brand image.',
      ] },
      { type: 'p', text: "Today's inbound marketing leads to tomorrow's client generation. With organic strategies at your disposal, get set to be found by a huge customer base." },
    ],
  },
]

export const contact = {
  hero: { eyebrow: 'Contact us', title: "We're here to help you", text: 'Tell us about your project and a specialist will get back to you shortly.', image: '/images/contactuu-sec2-left-min.jpg' },
  cards: [
    { icon: 'pin', title: 'We are located', lines: ['Orlando, Florida', 'San Diego, California'] },
    { icon: 'chat', title: "Let's talk", lines: ['Skype: gcl-global.com', 'WhatsApp: gcl-global.com'] },
    { icon: 'mail', title: 'E-mail us', lines: ['info@gcl-global.com', 'gcruz@gcl-global.com'] },
    { icon: 'star', title: 'Customer services', lines: ['Going the extra mile for your business.'] },
  ],
  form: { eyebrow: "Fill out the form and we'll be in touch soon", title: 'Ready to request a quote?' },
}
