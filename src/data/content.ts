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
} from '@/types';

export const SITE_SETTINGS: SiteSettings = {
  brandName: "SAKIB'S CREATION",
  tagline: 'Where Creativity Meets Precision',
  heroHeadline: 'I Design Brands, Websites & Digital Experiences.',
  heroSubtitle: 'Graphic Design • Web Development • UI/UX • Digital Experiences',
  heroDescription:
    'I turn ideas into clear, useful and visually engaging digital experiences — from brand identity and websites to UI/UX and creative digital products.',
  primaryCta: 'View My Work',
  secondaryCta: "Let's Work Together",
  email: 'sakib@sakibscreation.com',
  location: 'Dhaka, Bangladesh • Available Worldwide',
  availability: 'Available for Select Projects & Collaborations',
  socials: [
    { name: 'Email', handle: 'sakib@sakibscreation.com', url: 'mailto:sakib@sakibscreation.com' },
    { name: 'GitHub', handle: 'github.com/smsakib6452-dot', url: 'https://github.com/smsakib6452-dot' },
    { name: 'LinkedIn', handle: 'linkedin.com/in/sakib', url: 'https://linkedin.com' },
    { name: 'Behance', handle: 'behance.net/sakibscreation', url: 'https://behance.net' },
    { name: 'Instagram', handle: '@sakibscreation', url: 'https://instagram.com' },
    { name: 'Facebook', handle: 'facebook.com/sakibscreation', url: 'https://facebook.com' },
  ],
};

export const ABOUT_ME = {
  greeting: "Hi, I'm Sakib.",
  title: 'Designer • Developer • Creative Technologist',
  bio: [
    'I design visual identities, build responsive websites, and craft user interfaces with a focus on simplicity, purpose, and visual polish.',
    'My journey started with a strong foundation in graphic design and visual storytelling. Over time, I expanded into modern front-end web development, AI-assisted design workflows, and UI/UX design systems.',
    'I bridge the gap between creative design and code — ensuring every project looks distinctive, works reliably on all devices, and is easy for everyone to use.',
  ],
  values: [
    {
      title: 'Clear Design',
      description: 'Clean visual hierarchy and typography that visitors understand within seconds.',
    },
    {
      title: 'Useful Experiences',
      description: 'Digital interfaces built for real human needs, not just visual decoration.',
    },
    {
      title: 'Attention to Detail',
      description: 'Meticulous care in color contrast, responsive scaling, and smooth motion.',
    },
    {
      title: 'Continuous Learning',
      description: 'Constantly exploring modern web frameworks, UI patterns, and emerging tools.',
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
    title: 'Website Design & Development',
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
    tagline: 'Visual identity, branding, and graphic communication.',
    skills: [
      {
        name: 'Graphic Design',
        description: 'Visual balance, layouts, marketing assets, and brand collateral.',
        tools: ['Photoshop', 'Illustrator', 'InDesign'],
        icon: 'Palette',
      },
      {
        name: 'Brand Identity',
        description: 'Logo marks, color systems, typography pairing, and brand style guides.',
        tools: ['Illustrator', 'Figma'],
        icon: 'Compass',
      },
      {
        name: 'Social Media Design',
        description: 'Engaging visual kits, banner sets, and cohesive digital assets.',
        tools: ['Photoshop', 'Figma'],
        icon: 'Layout',
      },
      {
        name: 'Visual Communication',
        description: 'Information hierarchy, visual storytelling, and iconography.',
        tools: ['Illustrator', 'Figma'],
        icon: 'Eye',
      },
    ],
  },
  {
    id: 'grp-web',
    category: 'WEB',
    tagline: 'Building modern, fast, and responsive websites.',
    skills: [
      {
        name: 'Website Design',
        description: 'Designing intuitive, high-impact desktop and mobile page layouts.',
        tools: ['Figma', 'Framer'],
        icon: 'Layout',
      },
      {
        name: 'Frontend Development',
        description: 'Writing clean, semantic, and modern HTML5, CSS3, and JavaScript.',
        tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
        icon: 'Code2',
      },
      {
        name: 'Responsive Design',
        description: 'Ensuring seamless layouts across smartphones, tablets, and ultrawide screens.',
        tools: ['CSS Grid', 'Flexbox', 'Tailwind'],
        icon: 'Smartphone',
      },
      {
        name: 'React & Next.js',
        description: 'Component architecture, static generation, and fast page performance.',
        tools: ['Next.js', 'React', 'Vercel'],
        icon: 'Globe',
      },
    ],
  },
  {
    id: 'grp-product',
    category: 'PRODUCT',
    tagline: 'User-centered interface design and product prototypes.',
    skills: [
      {
        name: 'UI/UX Design',
        description: 'User-centered wireframes, ergonomic interfaces, and clear usability flows.',
        tools: ['Figma', 'FigJam'],
        icon: 'Layout',
      },
      {
        name: 'Wireframing & Flow',
        description: 'Structuring content hierarchy and user journeys before visual styling.',
        tools: ['FigJam', 'Whimsical'],
        icon: 'Grid',
      },
      {
        name: 'Interactive Prototyping',
        description: 'Clickable prototypes for testing navigation and realistic app behaviors.',
        tools: ['Figma Smart Animate'],
        icon: 'Layers',
      },
      {
        name: 'Design Systems',
        description: 'Reusable UI components, color variables, and scalable design tokens.',
        tools: ['Figma Components', 'Tailwind Tokens'],
        icon: 'Crosshair',
      },
    ],
  },
  {
    id: 'grp-creative',
    category: 'CREATIVE TECHNOLOGY',
    tagline: 'AI workflows, motion choreography, and digital experiments.',
    skills: [
      {
        name: 'AI-Assisted Workflows',
        description: 'Accelerating concept ideation, asset synthesis, and code scaffolding.',
        tools: ['Cursor AI', 'Claude', 'Midjourney', 'v0'],
        icon: 'Bot',
      },
      {
        name: 'Motion Design',
        description: 'Scroll-triggered reveals, entrance animations, and micro-interactions.',
        tools: ['GSAP', 'Lenis Scroll', 'CSS Keyframes'],
        icon: 'Sparkles',
      },
      {
        name: 'Interactive Experiences',
        description: 'Playful hover states, custom physics cursors, and audio ambiance.',
        tools: ['Web Audio API', 'HTML5 Canvas'],
        icon: 'Zap',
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
    id: 'aura-studio-platform',
    slug: 'aura-studio-platform',
    title: 'Aura Studio Digital Showcase',
    clientOrContext: 'Creative Studio Digital Experience',
    projectType: 'Concept Project',
    category: 'Website',
    year: '2025',
    tagline: 'An immersive digital design platform engineered with responsive layouts and fluid motion.',
    description:
      'A multi-page creative studio showcase combining bold editorial typography, dark-mode aesthetics, and real-time interactive case study presentations.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
    role: 'Design, Front-End Development & Motion Choreography',
    projectUrl: '#',
    liveDemoUrl: 'https://sakibscreation.com',
    githubUrl: 'https://github.com/smsakib6452-dot/Sakib-s-Creation',
    featured: true,
    order: 1,
    tags: ['Web Design', 'Next.js', 'GSAP Motion', 'UI/UX'],
    tools: ['Next.js', 'Tailwind CSS', 'GSAP', 'Figma'],
    deliverables: ['Responsive Web App', 'Interactive Case Studies', 'Design System', 'Custom Motion'],
    metrics: [
      { label: 'Animation Smoothness', value: '60 FPS Smooth' },
      { label: 'Responsive Testing', value: 'Mobile to 4K' },
    ],
    caseStudy: {
      overview:
        'Aura Studio was designed to explore how luxury editorial aesthetics can blend with fast front-end web development. The goal was to build a complete interactive brand experience that feels cinematic yet effortless to navigate.',
      challenge:
        'High-fashion editorial layouts often suffer on mobile screens with awkward typography wrapping and heavy animation lag. The challenge was maintaining artistic precision while ensuring fast load times and clean responsiveness on phones.',
      approach:
        'I established a modular grid system in Figma with strict typography scales, paired with Next.js component architecture to ensure every layout adapts fluidly across all screen sizes.',
      design:
        'An obsidian dark foundation (#08080a) accented by official brand orange (#f26522), high-contrast sans-serif headlines (Syne), and elegant serif accents (Playfair Display).',
      development:
        'Built with Next.js App Router, Tailwind CSS for scalable design tokens, Lenis for smooth virtual scrolling, and GSAP for scroll-triggered entrance reveals.',
      result:
        'A clean, highly responsive digital portfolio showcase that communicates creative authority with zero layout jitter across desktop and mobile devices.',
      reflection:
        'Balancing bold typography with clean responsive rules creates memorable web experiences without sacrificing usability.',
      highlights: [
        'Fully responsive split-screen storytelling modules',
        'Custom physics-based cursor with contextual hover cues',
        'Subtle film-grain overlay and ambient light halos',
      ],
    },
  },
  {
    id: 'lumina-brand-identity',
    slug: 'lumina-brand-identity',
    title: 'Lumina Visual Identity & Brand System',
    clientOrContext: 'Digital Studio Brand Exploration',
    projectType: 'Concept Project',
    category: 'Brand Design',
    year: '2025',
    tagline: 'A minimalist, forward-thinking visual identity system designed for a modern creative team.',
    description:
      'Comprehensive brand identity exploration including vector logo marks, custom typography palettes, social media design frameworks, and digital guidelines.',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=85',
    role: 'Graphic Designer & Brand Strategist',
    projectUrl: '#',
    liveDemoUrl: '#',
    featured: true,
    order: 2,
    tags: ['Brand Identity', 'Logo System', 'Typography Guide', 'Graphic Design'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    deliverables: ['Brand Identity Manual', 'Vector Logo Suite', 'Social Media Templates', 'Visual Asset Library'],
    metrics: [
      { label: 'Brand Asset Kit', value: '45+ Vector Deliverables' },
      { label: 'Typography Scale', value: 'Adaptive 8-Level System' },
    ],
    caseStudy: {
      overview:
        'Lumina is an identity design exploration built around clarity, geometric precision, and modern visual communication. It represents a clean, confident visual voice for contemporary digital brands.',
      challenge:
        'Creating a distinctive brand mark that remains legible at very small sizes (such as mobile favicons and app icons) while feeling sophisticated on large-scale promotional banners.',
      approach:
        'I drafted dozens of vector concepts focusing on simple geometric forms, optical balance, and high contrast before selecting the strongest mark and developing the full color system.',
      design:
        'Geometric sans-serif typography paired with bright electric cyan (#64d2ff), deep obsidian darks, generous negative space, and a modular layout grid.',
      development:
        'All vector assets exported in scalable SVG and EPS formats, with strict color profiles defined for both digital screens (RGB/Hex) and physical print (CMYK).',
      result:
        'A cohesive, versatile brand identity system that scales effortlessly across social media graphics, business cards, and digital marketing materials.',
      reflection:
        'Mastering vector typography and geometric proportions in 2D makes web and user interface design significantly stronger.',
      highlights: [
        'Modular vector monogram engineered on optical grid axes',
        'Complete dark-mode and light-mode color token guidelines',
        'Ready-to-use social media kit with reusable layout templates',
      ],
    },
  },
  {
    id: 'pulse-app-concept',
    slug: 'pulse-app-concept',
    title: 'Pulse Mobile Creative Companion',
    clientOrContext: 'Mobile App Concept & UI/UX Case Study',
    projectType: 'Concept Project',
    category: 'UI/UX',
    year: '2025',
    tagline: 'An intuitive mobile interface for creators to capture ideas, organize mood boards, and track sprints.',
    description:
      'End-to-end UI/UX case study and interactive mobile prototype featuring gesture-friendly navigation, dark-first aesthetics, and visual card organization.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1600&q=85',
    role: 'UI/UX Designer & Prototyper',
    projectUrl: '#',
    liveDemoUrl: '#',
    featured: true,
    order: 3,
    tags: ['UI/UX Design', 'App Concept', 'Mobile Interface', 'Figma Prototype'],
    tools: ['Figma', 'FigJam', 'React Native'],
    deliverables: ['User Flow Maps', 'High-Fidelity UI Screens', 'Interactive Prototype', 'Component Library'],
    metrics: [
      { label: 'Mobile Views', value: '28 UI Screen Layouts' },
      { label: 'Interaction Prototype', value: '100% Interactive in Figma' },
    ],
    caseStudy: {
      overview:
        'Pulse was designed to solve a common creative friction: ideas strike spontaneously, but existing note and project tools are often too text-heavy or cumbersome for visual thinkers on mobile.',
      challenge:
        'Balancing rapid one-tap media capture (sketches, voice notes, color swatches, bookmarks) with structured project management without cluttering a compact smartphone screen.',
      approach:
        'I mapped out user journeys to prioritize the bottom thumb-zone for all core capture actions, minimizing reaches to top corners and reducing cognitive friction.',
      design:
        'Ergonomic thumb-friendly navigation, soft charcoal cards against deep black backgrounds, and warm amber accents (#e58f4c) with high contrast for outdoor readability.',
      development:
        'Created high-fidelity screens and component variants in Figma with Auto Layout, accompanied by React Native prototype verification for natural touch gestures.',
      result:
        'A clean, highly usable mobile interface concept demonstrating disciplined UX thinking, clear visual hierarchy, and consideration for real-world touch ergonomics.',
      reflection:
        'Designing for mobile demands deep empathy for user attention and hand comfort. Button placement and feedback timing make a substantial difference.',
      highlights: [
        'Thumb-zone optimized bottom action drawers',
        'Visual mood board canvas with smooth pinch-to-zoom hierarchy',
        'High contrast dark mode optimized for OLED mobile displays',
      ],
    },
  },
  {
    id: 'nexus-generative-canvas',
    slug: 'nexus-generative-canvas',
    title: 'Nexus Kinetic Interaction Canvas',
    clientOrContext: 'Creative Code & Motion Experiment',
    projectType: 'Experimental Project',
    category: 'Experimental',
    year: '2025',
    tagline: 'An interactive audio-visual canvas exploring kinetic typography and mouse physics.',
    description:
      'An experimental digital lab piece investigating how cursor velocity and user scroll can animate and deform typography in real-time in the browser.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=85',
    role: 'Creative Coder & Motion Experimenter',
    projectUrl: '#',
    liveDemoUrl: '#',
    githubUrl: 'https://github.com/smsakib6452-dot/Sakib-s-Creation',
    featured: true,
    order: 4,
    tags: ['Creative Coding', 'Physics Motion', 'Typography', 'Experimental'],
    tools: ['JavaScript', 'HTML5 Canvas', 'GSAP', 'TypeScript'],
    deliverables: ['Live Web Experiment', 'Interactive Physics Playground', 'Reusable Motion Utility Hooks'],
    metrics: [
      { label: 'Interaction Response', value: '< 16ms Frame Budget' },
      { label: 'Physics Modes', value: '4 Dynamic Algorithms' },
    ],
    caseStudy: {
      overview:
        'Nexus is an ongoing digital experiment where I explore unconventional web interactions, kinetic typography, and math-driven UI animations.',
      challenge:
        'Achieving continuous 60fps canvas deformation and particle interactions without overloading the browser or interfering with normal page scrolling.',
      approach:
        'I utilized lightweight requestAnimationFrame rendering loops with mathematical sine-wave displacement curves, avoiding heavy third-party 3D engine overhead.',
      design:
        'Monochrome minimalism with electric violet gradients (#a78bfa), mathematical grid coordinates, and raw monospaced telemetry data overlays.',
      development:
        'Written in pure TypeScript with lightweight GSAP interpolation helpers, utilizing GPU-accelerated transforms and off-screen canvas buffers.',
      result:
        'A responsive, lightweight web experiment that tests interactive concepts and serves as a testing ground for client website signature animations.',
      reflection:
        'Exploring playful experiments without rigid constraints is where the most creative techniques and practical performance optimizations are discovered.',
      highlights: [
        'Real-time cursor velocity tracking and fluid typography repulsion',
        'Zero external heavy 3D engine overhead — pure optimized browser math',
        'Integrated into the Sakib’s Creation interactive visual toolkit',
      ],
    },
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'srv-01',
    number: '01',
    title: 'Brand Design',
    category: 'Visual Identity',
    tagline: 'Logo, visual identity, brand colors, typography and social media visuals.',
    description:
      'I craft clear, memorable visual identities that help your business stand out. From logo design and typography guidelines to social media kits and marketing graphics, everything is designed to be consistent and easy to use.',
    deliverables: [
      'Logo Mark & Vector Icon Suite',
      'Brand Color Palette & Typography Guidelines',
      'Social Media Templates (Post & Story Formats)',
      'Digital Banners & Marketing Graphics',
      'One-Page Brand Style Sheet',
    ],
    processSnippet: 'Discovery → Visual Moodboard → Vector Concepts → Final Brand Guide',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    featured: true,
    order: 1,
  },
  {
    id: 'srv-02',
    number: '02',
    title: 'Website Design',
    category: 'Web Layouts',
    tagline: 'Modern, responsive and user-friendly websites.',
    description:
      'I design clean, attractive, and easy-to-navigate website layouts. Focused on clear visual hierarchy, comfortable reading typography, and layouts that look fantastic on mobile phones, tablets, and desktop screens alike.',
    deliverables: [
      'High-Fidelity Figma Web Designs',
      'Mobile & Desktop Wireframe Blueprints',
      'Interactive Clickable Web Prototype',
      'Typography, Color & Component Specs for Development',
    ],
    processSnippet: 'Page Structure → Wireframes → High-Fidelity UI → Interactive Prototype',
    tools: ['Figma', 'Framer', 'Whimsical'],
    featured: true,
    order: 2,
  },
  {
    id: 'srv-03',
    number: '03',
    title: 'Web Development',
    category: 'Front-End Engineering',
    tagline: 'Turning designs into fast, functional and responsive websites.',
    description:
      'I turn designs into fast, reliable websites using modern technologies like Next.js, React, and Tailwind CSS. Every site is built with clean code, fast loading speeds, search engine optimization (SEO), and cross-device testing.',
    deliverables: [
      'Complete Responsive Next.js / React Website',
      'Clean, Modular Component Codebase',
      'Basic SEO & Social Share Preview Tags',
      'Deployment to Vercel with Live Production URL',
    ],
    processSnippet: 'Component Architecture → Styling & Responsive Rules → Quality Testing → Deployment',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    featured: true,
    order: 3,
  },
  {
    id: 'srv-04',
    number: '04',
    title: 'UI/UX Design',
    category: 'Product Design',
    tagline: 'User flows, wireframes, interfaces and prototypes for digital products.',
    description:
      'I design digital product interfaces that are simple and enjoyable to use. Through thoughtful user journey mapping, clean wireframes, and interactive Figma prototypes, I make sure your users find what they need without confusion.',
    deliverables: [
      'User Flow & Navigation Architecture Maps',
      'Mobile & Web UI Screen Kits in Figma',
      'Clickable Interactive Prototypes',
      'Design System Components & UI Tokens',
    ],
    processSnippet: 'User Flow Mapping → Wireframing → UI Screen Design → Interactive Prototype',
    tools: ['Figma', 'FigJam'],
    featured: true,
    order: 4,
  },
  {
    id: 'srv-05',
    number: '05',
    title: 'Creative Digital Experiences',
    category: 'Interactive Motion',
    tagline: 'Interactive websites, motion and experimental digital experiences.',
    description:
      'For projects that need extra creative flair, I add smooth scroll reveals, tasteful animations, and subtle interactive micro-interactions that make your website memorable while keeping it fast and accessible.',
    deliverables: [
      'Smooth Scroll Reveal Choreography',
      'Subtle Button & Card Micro-Interactions',
      'Interactive Visual Accents',
      'Reduced-Motion Accessibility Support',
    ],
    processSnippet: 'Motion Concept → GSAP Choreography → Performance Tuning → Final Polish',
    tools: ['GSAP', 'Lenis Smooth Scroll', 'CSS Animations'],
    featured: true,
    order: 5,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phaseName: 'DISCOVER',
    title: 'Understand Goals & Requirements',
    shortSummary: 'We define the project purpose, target audience, and key deliverables.',
    description:
      'We begin by clarifying what you want to achieve, who your audience is, and what visual style suits your brand best. We align on scope, deliverables, and timelines.',
    activities: [
      'Clarify project goals and requirements',
      'Review visual references and aesthetic inspirations',
      'Identify target audience needs',
      'Set clear project milestones and timeline',
    ],
    keyOutcome: 'Clear project brief and agreed-upon creative direction',
    tools: ['Notion', 'FigJam'],
  },
  {
    number: '02',
    phaseName: 'PLAN',
    title: 'Structure & User Flow Blueprint',
    shortSummary: 'We organize the page structure and user journeys for clarity.',
    description:
      'Before designing visuals or writing code, we map out the information hierarchy. We organize the content so visitors can find information easily and take action.',
    activities: [
      'Map page structure and user navigation flows',
      'Create low-fidelity wireframe blueprints',
      'Define clear Call-to-Action (CTA) placements',
      'Organize content sections logically',
    ],
    keyOutcome: 'Approved wireframe blueprint & content structure',
    tools: ['Figma', 'Whimsical'],
  },
  {
    number: '03',
    phaseName: 'DESIGN',
    title: 'Visual Craft & High-Fidelity Design',
    shortSummary: 'We craft typography, colors, and responsive interface layouts.',
    description:
      'This is where the visual identity comes alive. I design high-fidelity desktop and mobile layouts in Figma with harmonious colors, readable typography, and polished UI cards.',
    activities: [
      'Design desktop and mobile high-fidelity UI screens',
      'Select typography scales and accessible color contrast',
      'Build reusable UI component library',
      'Create interactive clickable prototype in Figma',
    ],
    keyOutcome: 'High-fidelity Figma design system and clickable prototype',
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop'],
  },
  {
    number: '04',
    phaseName: 'BUILD',
    title: 'Clean Front-End Development',
    shortSummary: 'We turn designs into fast, responsive, and clean website code.',
    description:
      'Translating the approved designs into modern, clean code using Next.js, React, and Tailwind CSS. The website is built to be fast, responsive, and easy to maintain.',
    activities: [
      'Build modular Next.js / React component architecture',
      'Apply Tailwind CSS styling and responsive layout rules',
      'Ensure cross-device compatibility across all screen sizes',
      'Test keyboard navigation and basic accessibility',
    ],
    keyOutcome: 'Clean, responsive, and functional code repository',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
  },
  {
    number: '05',
    phaseName: 'REFINE',
    title: 'Motion Polish & Performance Check',
    shortSummary: 'We add subtle animations, test speeds, and ensure accessibility.',
    description:
      'Adding purposeful micro-interactions and smooth scroll animations without slowing down the site. We audit performance, test mobile responsiveness, and respect reduced motion.',
    activities: [
      'Add smooth scroll reveals and button interactions',
      'Optimize image sizes and font loading speeds',
      'Verify WCAG color contrast and keyboard focus states',
      'Ensure zero layout shifts and seamless mobile UX',
    ],
    keyOutcome: 'Polished, fast, and accessible digital experience',
    tools: ['GSAP', 'Chrome DevTools', 'Lighthouse'],
  },
  {
    number: '06',
    phaseName: 'LAUNCH',
    title: 'Deployment & Final Hand-off',
    shortSummary: 'We publish the website live with proper SEO and social share tags.',
    description:
      'The website goes live on high-speed global hosting. We configure search engine tags (SEO), verify social share previews, and deliver organized files ready for future updates.',
    activities: [
      'Deploy to high-speed global CDN (Vercel)',
      'Configure SEO title tags, meta descriptions, and OpenGraph images',
      'Test live URLs across Safari, Chrome, Edge, iOS, and Android',
      'Deliver organized assets and hand-off documentation',
    ],
    keyOutcome: 'Live published website ready to share with clients and the world',
    tools: ['Vercel', 'GitHub', 'Google Search Console'],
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
