import {
  SiteSettings,
  FocusPillar,
  Skill,
  SkillCategoryGroup,
  Project,
  ServiceOffering,
  ProcessStep,
  AICreativeNode,
  Experiment,
  JourneyMilestone,
  DesignWorkItem,
} from '@/types';

export const SITE_SETTINGS: SiteSettings = {
  brandName: "Sakib's Creation",
  tagline: 'From sketch to launch',
  heroHeadline: 'I design brands and build websites for growing businesses.',
  heroSubtitle: 'Brand design • Social media design • Web design & development',
  heroDescription:
    'Logos, social media posts and fast, mobile-friendly websites, designed and built by one person. Based in Chattogram, working with clients anywhere.',
  primaryCta: 'View My Work',
  secondaryCta: "Let's Work Together",
  email: 'sa.sakib360@gmail.com',
  whatsapp: '8801839008339',
  location: 'Chattogram, Bangladesh • Available Worldwide',
  availability: 'Available for Select Projects & Collaborations',
  socials: [
    { name: 'Email', handle: 'sa.sakib360@gmail.com', url: 'mailto:sa.sakib360@gmail.com' },
    { name: 'GitHub', handle: 'github.com/smsakib6452-dot', url: 'https://github.com/smsakib6452-dot' },
    { name: 'Behance', handle: 'behance.net/sakibs_creation', url: 'https://www.behance.net/sakibs_creation' },
    { name: 'Instagram', handle: '@sakibs_creation360', url: 'https://www.instagram.com/sakibs_creation360/' },
    { name: 'Facebook', handle: 'facebook.com/createsbysakib', url: 'https://www.facebook.com/createsbysakib' },
  ],
};

export const ABOUT_ME = {
  greeting: "Hi, I'm Sakib.",
  title: 'Designer & web developer · Chattogram, Bangladesh',
  bio: [
    'I started as a graphic designer, making logos, posters and social media posts. I still design regularly for Infinity Bangladesh, a youth-led volunteer organisation in Chattogram.',
    "Then I learned to build websites, so my designs don't lose their quality when they go online. Now I do both, and you work with one person from the first sketch to the live site.",
  ],
  values: [
    {
      title: 'Clear at first glance',
      description: 'Visitors should understand what you offer within a few seconds.',
    },
    {
      title: 'Made for phones first',
      description: 'Most of your customers will see your brand on a phone, so I design for that screen first.',
    },
    {
      title: 'You always know where things stand',
      description: 'I share progress as I go and give honest timelines, not surprises.',
    },
  ],
};

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    id: 'pillar-01',
    number: '01',
    title: 'Brand & Graphic Design',
    tagline: 'Distinctive visual identities, logos, typography, and social media visual systems.',
    description:
      'The visual foundation of any project. Grounded in color balance, typographic hierarchy, and clean geometry that makes brands instantly recognizable.',
    skills: ['Brand Identity Systems', 'Logo Marks & Guidelines', 'Social Media Templates', 'Visual Communication'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'pillar-02',
    number: '02',
    title: 'Website design & development',
    tagline: 'Modern, fast, and fully responsive websites built with Next.js and clean code.',
    description:
      'Translating design concepts into fast, interactive web experiences with smooth animations, mobile-first responsiveness, and structured SEO.',
    skills: ['Next.js & React', 'Tailwind CSS', 'Responsive Layouts', 'Smooth Motion & GSAP'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'pillar-03',
    number: '03',
    title: 'UI/UX & Product Design',
    tagline: 'User flows, wireframes, accessible interfaces, and interactive prototypes.',
    description:
      'Designing intuitive digital products that guide users effortlessly from first impression to final action using structured Figma design systems.',
    skills: ['User Journey Mapping', 'Figma Wireframing', 'Interactive Prototypes', 'Design Systems'],
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'pillar-04',
    number: '04',
    title: 'Creative Technology & AI',
    tagline: 'AI-assisted workflows, motion choreography, and experimental web interactions.',
    description:
      'Harnessing modern AI tools to accelerate design variations and prototyping while crafting subtle, purposeful web animations.',
    skills: ['AI-Assisted Workflows', 'Kinetic Typography', 'Micro-Interactions', 'Interactive Canvas'],
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=85',
  },
];

export const SKILL_GROUPS: SkillCategoryGroup[] = [
  {
    id: 'grp-design',
    category: 'DESIGN',
    tagline: 'Logos, brand visuals and social media graphics.',
    skills: [
      {
        name: 'Brand & Logo Design',
        description: 'Logos, colour palettes, font choices and simple brand guides.',
        tools: ['Illustrator', 'Photoshop'],
        icon: 'Compass',
      },
      {
        name: 'Social Media Design',
        description: 'Posts, stories, event and campaign graphics in the right sizes.',
        tools: ['Photoshop', 'Illustrator'],
        icon: 'Layout',
      },
      {
        name: 'Print Design',
        description: 'Posters, banners and book pages, ready for printing.',
        tools: ['Illustrator'],
        icon: 'Palette',
      },
    ],
  },
  {
    id: 'grp-web',
    category: 'WEB',
    tagline: 'Fast, mobile-friendly websites, designed and built by me.',
    skills: [
      {
        name: 'Website Design & Development',
        description: 'Mobile-first websites, designed and built in code, then published online.',
        tools: ['Next.js', 'Tailwind CSS', 'Vercel'],
        icon: 'Code2',
      },
      {
        name: 'Website Fixes & Updates',
        description: 'Improving existing sites: speed, mobile layout, broken links and content updates.',
        tools: ['Next.js', 'Vercel'],
        icon: 'Smartphone',
      },
      {
        name: 'Basic SEO',
        description: 'Page titles, descriptions and sitemaps so Google can find the site.',
        tools: ['Google Search Console'],
        icon: 'Globe',
      },
    ],
  },
];

export const SKILLS: Skill[] = [
  {
    id: 'sk-01',
    name: 'Graphic Design & Brand Identity',
    category: 'DESIGN',
    description: 'Logo marks, typography palettes, brand guidelines, and social media creative assets.',
    icon: 'Palette',
    tools: ['Photoshop', 'Illustrator', 'Figma'],
    featured: true,
    order: 1,
  },
  {
    id: 'sk-02',
    name: 'Website Design & Wireframing',
    category: 'WEB',
    description: 'Clean, modern, and mobile-friendly website layouts designed with visual hierarchy.',
    icon: 'Layout',
    tools: ['Figma', 'Framer', 'Whimsical'],
    featured: true,
    order: 2,
  },
  {
    id: 'sk-03',
    name: 'Modern Web Development',
    category: 'WEB',
    description: 'Building fast, responsive web platforms using React, Next.js, and Tailwind CSS.',
    icon: 'Code2',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    featured: true,
    order: 3,
  },
  {
    id: 'sk-04',
    name: 'UI/UX Interface & Prototyping',
    category: 'PRODUCT',
    description: 'User flows, clickable mobile prototypes, design tokens, and product interface kits.',
    icon: 'Smartphone',
    tools: ['Figma', 'FigJam'],
    featured: true,
    order: 4,
  },
  {
    id: 'sk-05',
    name: 'AI-Assisted Creation & Prototyping',
    category: 'CREATIVE TECHNOLOGY',
    description: 'Leveraging modern AI tooling for rapid component scaffolding and visual exploration.',
    icon: 'Bot',
    tools: ['Cursor AI', 'Claude', 'v0 by Vercel'],
    featured: true,
    order: 5,
  },
  {
    id: 'sk-06',
    name: 'Motion & Interactive Choreography',
    category: 'CREATIVE TECHNOLOGY',
    description: 'Purposeful page transitions, GSAP scroll reveals, and responsive micro-interactions.',
    icon: 'Sparkles',
    tools: ['GSAP', 'Lenis Smooth Scroll'],
    featured: true,
    order: 6,
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'infinity-bangladesh',
    slug: 'infinity-bangladesh',
    title: 'Infinity Bangladesh',
    clientOrContext: 'Youth-Led Volunteer Organisation',
    projectType: 'Live Project',
    category: 'Website',
    year: '2026',
    tagline: 'Official website for a youth-led volunteer organisation in Chattogram.',
    description:
      'Infinity Bangladesh has helped underprivileged people across Chattogram since 2015. I designed and built its website so people can learn about its work, join as volunteers and find blood donors quickly.',
    image: '/images/projects/infinity-bangladesh.webp',
    role: 'Design and development',
    liveDemoUrl: 'https://infinitybangladesh.vercel.app/',
    featured: true,
    order: 1,
    tags: ['Website', 'Bilingual', 'Blood Donor Directory'],
    tools: ['Next.js', 'Tailwind CSS', 'Vercel'],
    deliverables: [
      'Blood donor directory: donors choose to show or hide their number, and new donors appear only after admin approval',
      'Bangla and English versions',
      'Pages for programmes, campaigns and events',
    ],
  },
  {
    id: 'ghuraghuri',
    slug: 'ghuraghuri',
    title: 'Ghuraghuri',
    clientOrContext: 'Bangladesh Travel Guide',
    projectType: 'Personal Project',
    category: 'Website',
    year: '2026',
    tagline: 'A Bangladesh travel guide with 277 places across 64 districts.',
    description:
      'A free travel website I built to help people plan trips around Bangladesh: places, hotels, restaurants, transport and weather in one site.',
    image: '/images/projects/ghuraghuri.webp',
    role: 'Design and development',
    liveDemoUrl: 'https://ghuraghuri.vercel.app/',
    featured: true,
    order: 2,
    tags: ['Website', 'Travel Guide', 'Live Weather'],
    tools: ['Next.js', 'Tailwind CSS', 'Vercel'],
    deliverables: [
      'Search with trending destinations',
      'Browse by division and district',
      'Live weather for popular places',
    ],
  },
  {
    id: 'vaanam',
    slug: 'vaanam',
    title: 'Vaanam',
    clientOrContext: 'Restaurant & Tea House Website',
    projectType: 'Concept Project',
    category: 'Website',
    year: '2026',
    tagline: 'A website concept for a Chattogram restaurant and tea house.',
    description:
      'Built to show what a local restaurant\'s website can look like: a food-first design, menu highlights and an easy "Reserve table" button.',
    image: '/images/projects/vaanam.webp',
    role: 'Design and development',
    liveDemoUrl: 'https://vaanam-chattogram.vercel.app/',
    featured: true,
    order: 3,
    tags: ['Restaurant Website', 'Menu', 'Mobile-First'],
    tools: ['Next.js', 'Tailwind CSS', 'Vercel'],
    deliverables: [
      'Menu sections with photos',
      'Table reservation button',
      'Works smoothly on phones',
    ],
  },
  {
    id: 'avoroni',
    slug: 'avoroni',
    title: 'Avoroni',
    clientOrContext: 'Premium Saree Online Store',
    projectType: 'Concept Project',
    category: 'Website',
    year: '2026',
    tagline: 'An online store concept for a premium saree brand.',
    description:
      'Built to show how a clothing brand can sell online: product listings with prices, quick view and ordering through WhatsApp. Product images are AI-generated for this concept.',
    image: '/images/projects/avoroni.webp',
    role: 'Design and development',
    liveDemoUrl: 'https://avoroni.vercel.app/',
    featured: true,
    order: 4,
    tags: ['Online Store', 'WhatsApp Ordering', 'Bilingual'],
    tools: ['Next.js', 'Tailwind CSS', 'Vercel'],
    deliverables: [
      'Product cards with prices and quick view',
      'WhatsApp ordering',
      'Bangla and English',
    ],
  },
  {
    id: 'love-universe',
    slug: 'love-universe',
    title: 'Love Universe',
    clientOrContext: 'Interactive 3D Experiment',
    projectType: 'Experimental Project',
    category: 'Experimental',
    year: '2026',
    tagline: 'An interactive 3D experience made from text and photos.',
    description:
      'Visitors type a name or message, or upload photos, and watch them form a rotating 3D shape: a heart, a flower, a galaxy and more.',
    image: '/images/projects/love-universe.webp',
    role: 'Design and development',
    liveDemoUrl: 'https://loveuniversebysakib.vercel.app/',
    featured: true,
    order: 5,
    tags: ['Interactive 3D', 'Experimental', 'Web Experience'],
    tools: [],
    deliverables: [
      'Custom text and love-letter mode',
      'Photo mosaic from uploaded pictures',
      '"I love you" in 32 languages',
    ],
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'srv-03',
    number: '01',
    title: 'Website design & development',
    category: 'Websites',
    tagline: 'A fast website that works well on phones and brings people to contact you.',
    description:
      'I design your website and build it myself, so what you approve is exactly what goes live. Every site is made for phones first, loads quickly, and makes it easy for visitors to call, message or email you.',
    deliverables: [
      'Website design for mobile and desktop',
      'Fully built, fast website (Next.js)',
      'WhatsApp, call and email buttons',
      'Basic Google setup (titles, descriptions, sitemap)',
      'Website published online, with help connecting your domain',
    ],
    processSnippet: 'Plan the pages → Design → Build → Your review → Go live',
    tools: ['Next.js', 'Tailwind CSS', 'Vercel'],
    featured: true,
    order: 1,
  },
  {
    id: 'srv-01',
    number: '02',
    title: 'Brand & logo design',
    category: 'Brand Identity',
    tagline: 'A logo and visual style that makes your business easy to recognise.',
    description:
      'I design your logo, choose your colours and fonts, and put it all in a simple guide so everything you post or print looks like it comes from the same business.',
    deliverables: [
      'Logo files in PNG, SVG and PDF (light and dark versions)',
      'Colour palette and font choices',
      'One-page brand guide',
      'Profile picture and cover image for your social pages',
    ],
    processSnippet: 'Short call → Ideas and sketches → Logo options → Final files',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    featured: true,
    order: 2,
  },
  {
    id: 'srv-02',
    number: '03',
    title: 'Social media & print design',
    category: 'Social Media',
    tagline: 'Posts that look professional and match your brand, plus posters, banners and book pages ready for print.',
    description:
      'I design posts, stories and campaign graphics for Facebook and Instagram. I can also make reusable templates so your team can post on time without waiting for a designer.',
    deliverables: [
      'Post and story designs in the right sizes',
      'Event and campaign graphics',
      'Editable templates for regular posts',
      'Profile and cover images',
      'Print-ready posters, banners and book pages',
    ],
    processSnippet: 'Your content → Design → Your feedback → Ready-to-post files',
    tools: ['Adobe Photoshop', 'Adobe Illustrator'],
    featured: true,
    order: 3,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phaseName: 'TALK',
    title: 'Understand what you need',
    shortSummary: 'A quick chat on WhatsApp or a call about your goals.',
    description:
      'You tell me about your business, your customers and what you need. I ask a few questions and we look at examples, so we agree on the style.',
    activities: [
      'Your goals and customers',
      'Examples you like',
      "What's included",
    ],
    keyOutcome: "A clear list of what I'll deliver",
    tools: [],
  },
  {
    number: '02',
    phaseName: 'PLAN',
    title: 'Agree on price and time',
    shortSummary: 'You know the price and delivery date before work starts.',
    description:
      "I send you what's included, the price and the delivery date in writing. Work starts only after you're happy with the plan.",
    activities: [
      "What's included",
      'Price and delivery date in writing',
      'Your approval before work starts',
    ],
    keyOutcome: 'No surprises on cost or time',
    tools: [],
  },
  {
    number: '03',
    phaseName: 'CREATE',
    title: 'Design, build and share progress',
    shortSummary: 'I create the work and show you progress along the way.',
    description:
      'For logos and posts, you get first designs to review. For websites, you see the real pages on a preview link while I build them.',
    activities: [
      'First designs or a preview link',
      'Your feedback',
      'Up to 2 rounds of changes included',
    ],
    keyOutcome: "A version you're happy with",
    tools: [],
  },
  {
    number: '04',
    phaseName: 'DELIVER',
    title: 'Ready to use',
    shortSummary: 'You get final files, or your website goes live.',
    description:
      'You receive final files in the formats you need. Websites are published, checked on phones first, and set up so Google can find them.',
    activities: [
      'Final files',
      'Website published',
      'Checked on phones',
    ],
    keyOutcome: 'Everything ready to use',
    tools: [],
  },
];

export const AI_CREATIVE_NODES: AICreativeNode[] = [
  {
    id: 'node-01',
    title: 'Human Direction & Taste',
    category: 'Human Creativity',
    description: 'Setting creative direction, visual taste, color harmony, typography hierarchy, and emotional clarity.',
    role: 'The Designer & Curator',
    tools: ['Artistic Vision', 'Design Taste', 'Empathy', 'Design Judgment'],
    icon: 'Eye',
  },
  {
    id: 'node-02',
    title: 'AI Velocity & Prototyping',
    category: 'AI Acceleration',
    description: 'Exploring layout variations rapidly, scaffolding code architectures, and accelerating prototyping.',
    role: 'The Creative Multiplier',
    tools: ['Cursor AI', 'Claude', 'Midjourney', 'v0 by Vercel'],
    icon: 'Zap',
  },
  {
    id: 'node-03',
    title: 'Refined Digital Experience',
    category: 'Creative Output',
    description: 'Human-crafted precision combined with modern development tools to produce fast, clean digital work.',
    role: 'The Final Result',
    tools: ['Next.js Websites', 'Brand Systems', 'Interactive Prototypes'],
    icon: 'Sparkles',
  },
];

export const PLAYGROUND_EXPERIMENTS: Experiment[] = [
  {
    id: 'exp-01',
    title: 'Kinetic Typography Velocity Study',
    category: 'Motion Study',
    description: 'A study exploring how scroll velocity and cursor proximity can animate typography in the browser.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=85',
    tools: ['GSAP', 'CSS Transforms', 'TypeScript'],
    url: '#',
    date: '2025',
    featured: true,
    interactiveNote: 'Hover across the card to test velocity inertia.',
  },
  {
    id: 'exp-02',
    title: 'AI Prompt-to-Layout Workflow Experiment',
    category: 'AI Prototype',
    description: 'Testing prompt engineering workflows to rapidly generate responsive editorial CSS grid configurations.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=85',
    tools: ['Claude', 'Tailwind CSS', 'Next.js'],
    url: '#',
    date: '2025',
    featured: true,
    interactiveNote: 'Scaffolded an editorial multi-column layout rapidly.',
  },
  {
    id: 'exp-03',
    title: 'Ambient Sound Widget with Web Audio',
    category: 'UI Experiment',
    description: 'A compact floating sound toggle with real-time synthesized harmonic frequencies and smooth glass styling.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85',
    tools: ['Web Audio API', 'Canvas 2D', 'CSS Glass'],
    url: '#',
    date: '2024',
    featured: true,
    interactiveNote: 'Available via the sound button in the top navigation bar.',
  },
  {
    id: 'exp-04',
    title: 'Mobile Bottom Sheet Touch Prototype',
    category: 'App Concept',
    description: 'Exploring spring-physics bottom sheets and tactile visual cues for mobile creator workflows.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=85',
    tools: ['Figma Smart Animate', 'React Native'],
    url: '#',
    date: '2024',
    featured: false,
    interactiveNote: 'Natural rubber-band drag constraints on mobile touch.',
  },
];

export const LEARNING_JOURNEY: JourneyMilestone[] = [
  {
    id: 'm-01',
    year: '2023',
    title: 'Graphic Design & Visual Composition',
    category: 'Graphic Design',
    description:
      'Immersed deeply in fundamental visual design principles: typography hierarchy, color psychology, vector art, and brand identity systems using Photoshop and Illustrator.',
    focusArea: 'Visual Storytelling & Brand Identity',
  },
  {
    id: 'm-02',
    year: '2024',
    title: 'AI-Assisted Web Creation & Modern Front-End',
    category: 'Web & AI',
    description:
      'Began leveraging modern AI tools (Claude, Cursor, v0) to bridge visual design into live code. Learned how AI empowers creators to scaffold web platforms rapidly and cleanly.',
    focusArea: 'Prompt-to-Code & Rapid Prototyping',
  },
  {
    id: 'm-03',
    year: '2025',
    title: 'Web Development & Motion Choreography',
    category: 'Development & Motion',
    description:
      'Mastered Next.js, React, TypeScript, and Tailwind CSS. Integrated smooth scrolling (Lenis), scroll-triggered timelines (GSAP), and responsive UI component architectures.',
    focusArea: 'Next.js, TypeScript & GSAP Motion',
  },
  {
    id: 'm-04',
    year: '2026',
    title: 'UI/UX Design Systems & Digital Products',
    category: 'UI/UX & Products',
    description:
      'Focused on deep user experience design, mobile ergonomics, scalable design tokens in Figma, and crafting user-friendly digital products for global clients.',
    focusArea: 'UI/UX Architecture & Product Prototyping',
  },
];

export const DESIGN_WORK: DesignWorkItem[] = [
  {
    id: 'design-flood-relief',
    group: 'infinity',
    title: 'Flood relief appeal',
    client: 'Infinity Bangladesh',
    type: 'Social media post',
    images: [
      {
        gridSrc: '/images/design/infinity-flood-relief-poster.webp',
        fullSrc: '/images/design/infinity-flood-relief-poster-full.webp',
        width: 1024,
        height: 1024,
        alt: 'Flood relief appeal poster for Infinity Bangladesh, flood photos placed inside the Infinity logo shape',
      },
    ],
  },
  {
    id: 'design-21-february',
    group: 'infinity',
    title: '21 February tribute',
    client: 'Infinity Bangladesh',
    type: 'Social media post',
    images: [
      {
        gridSrc: '/images/design/infinity-21-february-poster.webp',
        fullSrc: '/images/design/infinity-21-february-poster-full.webp',
        width: 1200,
        height: 1200,
        alt: 'International Mother Language Day poster with a glowing Shaheed Minar',
      },
    ],
  },
  {
    id: 'design-eid-gift',
    group: 'infinity',
    title: 'Eid gift campaign',
    client: 'Infinity Bangladesh',
    type: 'Social media post',
    images: [
      {
        gridSrc: '/images/design/infinity-eid-gift-campaign.webp',
        fullSrc: '/images/design/infinity-eid-gift-campaign-full.webp',
        width: 1200,
        height: 1200,
        alt: 'Eid gift distribution campaign poster for Infinity Bangladesh with festive typography and donation details',
      },
    ],
  },
  {
    id: 'design-sharodiyo',
    group: 'infinity',
    title: 'Sharodiyo greeting',
    client: 'Infinity Bangladesh',
    type: 'Social media post',
    images: [
      {
        gridSrc: '/images/design/infinity-sharodiyo-greeting.webp',
        fullSrc: '/images/design/infinity-sharodiyo-greeting-full.webp',
        width: 1200,
        height: 1200,
        alt: 'Sharodiyo Durga Puja greeting social media post designed for Infinity Bangladesh',
      },
    ],
  },
  {
    id: 'design-ramadan-calendar',
    group: 'infinity',
    title: 'Ramadan calendar 2026',
    client: 'Infinity Bangladesh',
    type: 'Print design (calendar)',
    images: [
      {
        gridSrc: '/images/design/infinity-ramadan-calendar-wall.webp',
        fullSrc: '/images/design/infinity-ramadan-calendar-wall-full.webp',
        width: 1200,
        height: 900,
        alt: 'Wall calendar print mockup for Infinity Bangladesh 2026 Ramadan sehri and iftar timetable',
      },
      {
        gridSrc: '/images/design/infinity-ramadan-calendar-desk.webp',
        fullSrc: '/images/design/infinity-ramadan-calendar-desk-full.webp',
        width: 1200,
        height: 900,
        alt: 'Desk calendar print mockup for Infinity Bangladesh 2026 Ramadan timetable',
      },
    ],
  },
  {
    id: 'design-condolence',
    group: 'infinity',
    title: 'Condolence banner',
    client: 'Infinity Bangladesh',
    type: 'Banner',
    images: [
      {
        gridSrc: '/images/design/infinity-condolence-banner.webp',
        fullSrc: '/images/design/infinity-condolence-banner-full.webp',
        width: 1200,
        height: 600,
        alt: 'Wide condolence banner designed for Infinity Bangladesh with clean commemorative typography',
      },
    ],
  },
  {
    id: 'design-akhis-makeover',
    group: 'logos',
    title: "Akhi's Makeover logo",
    client: 'Beauty salon, Chattogram',
    type: 'Logo design',
    isLogoCard: true,
    images: [
      {
        gridSrc: '/images/design/akhis-makeover-logo.webp',
        fullSrc: '/images/design/akhis-makeover-logo-full.webp',
        width: 1200,
        height: 1200,
        alt: "Brand logo mark for Akhi's Makeover beauty salon in Chattogram",
      },
      {
        gridSrc: '/images/design/akhis-makeover-logo-mockup.webp',
        fullSrc: '/images/design/akhis-makeover-logo-mockup-full.webp',
        width: 1200,
        height: 1200,
        alt: "Akhi's Makeover logo presented on a textured brand stationery mockup",
      },
    ],
  },
  {
    id: 'design-sakibs-creation',
    group: 'logos',
    title: "Sakib's Creation brand",
    client: 'My own brand',
    type: 'Logo design',
    isLogoCard: true,
    images: [
      {
        gridSrc: '/brand/logo-dark.svg',
        fullSrc: '/brand/logo-dark.svg',
        width: 1080,
        height: 434,
        alt: "Sakib's Creation studio logo featuring the geometric SC monogram and wordmark",
      },
    ],
  },
];
