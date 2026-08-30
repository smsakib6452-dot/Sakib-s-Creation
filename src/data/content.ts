import {
  SiteSettings,
  FocusPillar,
  Skill,
  Project,
  ServiceOffering,
  ProcessStep,
  AICreativeNode,
  Experiment,
  ToolItem,
  JourneyMilestone,
} from '@/types';

export const SITE_SETTINGS: SiteSettings = {
  brandName: "SAKIB'S CREATION",
  tagline: 'Where Creativity Meets Precision',
  heroTitle: "Designing Ideas.\nBuilding Experiences.\nCreating What's Next.",
  heroSubtitle: 'Graphic Design • AI Website Building • App Building • UI/UX • Creative Digital Experiences',
  heroDescription:
    "I don't just design. I create digital experiences. Where Creativity Meets Precision — merging visual design fundamentals with AI-driven web development, UI/UX systems, and experimental interfaces.",
  primaryCta: 'Explore My Work',
  secondaryCta: "Let's Create Something",
  email: 'sakib@sakibscreation.com',
  location: 'Dhaka, Bangladesh // Available Worldwide',
  availability: 'Available for Select Projects & Collaborations',
  socials: [
    { name: 'Email', handle: 'sakib@sakibscreation.com', url: 'mailto:sakib@sakibscreation.com' },
    { name: 'GitHub', handle: 'github.com/sakib', url: 'https://github.com' },
    { name: 'LinkedIn', handle: 'linkedin.com/in/sakib', url: 'https://linkedin.com' },
    { name: 'Behance', handle: 'behance.net/sakibscreation', url: 'https://behance.net' },
    { name: 'Instagram', handle: '@sakibscreation', url: 'https://instagram.com' },
    { name: 'Facebook', handle: 'facebook.com/sakibscreation', url: 'https://facebook.com' },
  ],
};

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    id: 'pillar-01',
    number: '01',
    title: 'Graphic & Visual Design',
    tagline: 'Crafting memorable visual identities, editorial layouts, and high-impact digital branding.',
    description:
      'The foundation of everything I build. Rooted in typography, color theory, compositional balance, and storytelling that turns raw ideas into unforgettable visuals.',
    skills: ['Brand Identity Systems', 'Visual Storytelling', 'Social & Marketing Creatives', 'Vector & Editorial Art'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'pillar-02',
    number: '02',
    title: 'AI-Driven Website Building',
    tagline: 'Accelerating digital creation using modern AI tooling, generative workflows, and rapid code prototyping.',
    description:
      'Leveraging cutting-edge AI as an amplifier to explore expansive design variations, scaffold modern code architectures, and bring dynamic web experiences to life at unprecedented speed.',
    skills: ['AI-Assisted Prototyping', 'Prompt-to-Code Engineering', 'Modern Responsive Layouts', 'Rapid Iteration Cycles'],
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'pillar-03',
    number: '03',
    title: 'Modern Web Development',
    tagline: 'Engineering smooth, interactive, and responsive web platforms using contemporary web frameworks.',
    description:
      'Translating design vision into fluid browser code with HTML5, CSS3, Tailwind CSS, TypeScript, Next.js, and GSAP animation orchestration.',
    skills: ['Next.js & React Architectures', 'Smooth Motion & GSAP', 'Responsive Component Engineering', 'Modern CSS & Glassmorphism'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'pillar-04',
    number: '04',
    title: 'UI/UX & App Building',
    tagline: 'Designing intuitive user interfaces, digital product flows, and interactive app concepts.',
    description:
      'Constantly expanding into UX wireframing, user-centric flows, high-fidelity app interfaces in Figma, and prototyping mobile & web product concepts.',
    skills: ['Figma Interface Design', 'User Flows & Wireframing', 'Interactive Prototypes', 'App Component Systems'],
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'pillar-05',
    number: '05',
    title: 'Creative Playground & Motion',
    tagline: 'Experimental playground where learning meets open-ended digital curiosity.',
    description:
      'Where I test micro-interactions, canvas shaders, generative UI components, and futuristic interface concepts as my skillset continuously compounds.',
    skills: ['Scroll-Driven Choreography', 'Physics & Custom Cursors', 'Micro-Interactions', 'Generative UI Experiments'],
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=85',
  },
];

export const SKILLS: Skill[] = [
  {
    id: 'sk-01',
    name: 'Graphic Design & Visual Identity',
    category: 'Graphic Design',
    description: 'Brand identity systems, logo design, visual guidelines, editorial layouts, and marketing assets.',
    icon: 'Palette',
    level: 'Advanced',
    tools: ['Photoshop', 'Illustrator', 'Figma', 'InDesign'],
    featured: true,
    order: 1,
  },
  {
    id: 'sk-02',
    name: 'AI-Assisted Web Creation',
    category: 'AI Website Building',
    description: 'Harnessing generative AI tools and LLMs for rapid design prototyping, smart scaffolding, and dynamic code creation.',
    icon: 'Bot',
    level: 'Proficient',
    tools: ['Cursor AI', 'Claude 3.7', 'v0 by Vercel', 'ChatGPT', 'Midjourney'],
    featured: true,
    order: 2,
  },
  {
    id: 'sk-03',
    name: 'Modern Web Development',
    category: 'Web Development',
    description: 'Building clean, fast, and responsive digital interfaces with modern React, Next.js, and TypeScript.',
    icon: 'Code2',
    level: 'Proficient',
    tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'HTML5/CSS3'],
    featured: true,
    order: 3,
  },
  {
    id: 'sk-04',
    name: 'UI/UX Interface Design',
    category: 'UI/UX Design',
    description: 'Crafting user-centered wireframes, responsive UI component systems, interactive prototypes, and usability flows.',
    icon: 'Layout',
    level: 'Practicing',
    tools: ['Figma', 'FigJam', 'Framer', 'Whimsical'],
    featured: true,
    order: 4,
  },
  {
    id: 'sk-05',
    name: 'App Prototyping & Building',
    category: 'App Building',
    description: 'Designing and building cross-platform app concepts, mobile-first design patterns, and functional prototypes.',
    icon: 'Smartphone',
    level: 'Practicing',
    tools: ['Figma', 'React Native', 'Expo', 'Tailwind'],
    featured: true,
    order: 5,
  },
  {
    id: 'sk-06',
    name: 'Motion Design & Choreography',
    category: 'Creative & Motion',
    description: 'Cinematic page transitions, scroll-driven animations, GSAP timelines, and micro-interactions.',
    icon: 'Sparkles',
    level: 'Proficient',
    tools: ['GSAP', 'Lenis Scroll', 'CSS Keyframes', 'After Effects'],
    featured: true,
    order: 6,
  },
  {
    id: 'sk-07',
    name: 'AI Prompt Engineering & Workflows',
    category: 'AI Tools',
    description: 'Constructing robust prompt pipelines for visual assets, copy generation, code refinement, and creative exploration.',
    icon: 'Cpu',
    level: 'Advanced',
    tools: ['Midjourney', 'DALL-E 3', 'Prompt Architecture', 'Runway'],
    featured: false,
    order: 7,
  },
  {
    id: 'sk-08',
    name: 'Digital Brand Strategy',
    category: 'Graphic Design',
    description: 'Positioning creative projects with cohesive typography, mood boards, tone of voice, and aesthetic direction.',
    icon: 'Compass',
    level: 'Proficient',
    tools: ['Figma', 'Notion', 'Moodboard Matrices'],
    featured: false,
    order: 8,
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'aura-studio-platform',
    slug: 'aura-studio-platform',
    title: 'Aura Studio Digital Ecosystem',
    clientOrContext: 'Creative Studio Web Experience Concept',
    category: 'AI Website',
    year: '2025',
    tagline: 'An immersive digital design platform engineered with AI-assisted workflows and fluid motion.',
    description:
      'A multi-page high-fashion creative studio showcase combining bold editorial typography, dynamic dark-mode aesthetics, and real-time interactive canvas transitions.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
    accentColor: '#f26522',
    role: 'Creative Direction, AI Web Building & Motion Design',
    projectUrl: '#',
    liveDemoUrl: 'https://sakibscreation.com',
    githubUrl: 'https://github.com',
    featured: true,
    order: 1,
    tags: ['AI Web Building', 'Next.js', 'GSAP Motion', 'Creative Direction'],
    tools: ['Next.js', 'Tailwind CSS', 'GSAP', 'Cursor AI', 'Figma'],
    deliverables: ['Responsive Web App', 'Interactive Case Studies', 'Custom Kinetic Physics Cursor', 'Design System'],
    metrics: [
      { label: 'Animation Smoothness', value: '60 FPS Ultra-Smooth' },
      { label: 'Responsive Coverage', value: 'Mobile to 4K Ultrawide' },
    ],
    caseStudy: {
      overview:
        'Aura Studio was conceptualized to test the limits of combining high-end luxury editorial aesthetics with AI-assisted web development pipelines. The goal was to build a complete interactive brand world from scratch in days rather than months.',
      challenge:
        'Traditional web development for high-end boutique studios often takes weeks of tedious manual styling and fragile animation setups. The challenge was to maintain meticulous artistic control over every pixel while utilizing AI tools to accelerate scaffolding and component engineering.',
      concept:
        'The conceptual direction fused brutalist oversized typography with delicate golden accents, dark glassmorphic layers, and continuous smooth scrolling to produce an hypnotic, unforgettable brand experience.',
      designDirection:
        'A monochromatic obsidian foundation (#08080a) layered with signature precision orange highlights (#f26522), high-contrast sans-serif editorial headlines (Syne), and elegant italic serif accents (Playfair Display).',
      process:
        '1. Visual Moodboarding & Typography Pairing in Figma.\n2. AI Prompt-driven Component Prototyping in Cursor & Claude.\n3. GSAP Timeline Orchestration & ScrollTrigger synchronization.\n4. Micro-interaction tuning and custom physics cursor integration.',
      development:
        'Built with Next.js App Router, Tailwind CSS for scalable styling tokens, Lenis for virtual smooth scrolling, and custom SVG filters for the signature film-grain overlay.',
      result:
        'A pristine, award-caliber digital platform that showcases work with cinematic pacing, zero layout jitter, and instantaneous responsiveness across all screen sizes.',
      reflection:
        'This project validated my core philosophy: AI does not replace the human creative eye; it liberates the designer from mechanical boilerplate so we can focus 100% on emotion, nuance, and interactive storytelling.',
      highlights: [
        'Custom physics-based cursor with contextual state labels',
        'Subtle film-grain overlay and ambient radial light halos',
        'Fully responsive split-screen storytelling modules',
      ],
    },
  },
  {
    id: 'lumina-brand-identity',
    slug: 'lumina-brand-identity',
    title: 'Lumina Visual Identity & Brand System',
    clientOrContext: 'Modern Creative Brand Concept',
    category: 'Graphic Design',
    year: '2025',
    tagline: 'A minimalist, forward-thinking visual identity system designed for a contemporary digital studio.',
    description:
      'Comprehensive brand identity exploration including generative logo marks, custom editorial typography palettes, social media design frameworks, and digital stationery systems.',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1600&q=85',
    accentColor: '#64d2ff',
    role: 'Lead Graphic Designer & Brand Strategist',
    projectUrl: '#',
    liveDemoUrl: '#',
    featured: true,
    order: 2,
    tags: ['Brand Identity', 'Logo System', 'Typography Guide', 'Graphic Design'],
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    deliverables: ['Brand Identity Manual', 'Vector Logo Suite', 'Social Media Templates', 'Visual Asset Library'],
    metrics: [
      { label: 'Brand Asset Kit', value: '45+ Vector Deliverables' },
      { label: 'Typography Scales', value: 'Adaptive 8-Level System' },
    ],
    caseStudy: {
      overview:
        'Lumina is an identity design exploration built around the concept of "clarity through light". It represents a clean, confident visual voice for modern digital creators, combining sharp geometry with radiant gradient accents.',
      challenge:
        'Creating a brand identity that stands out in a saturated digital landscape without relying on fleeting visual trends or overly complex iconography.',
      concept:
        'Prismatic refraction meets structured grid systems. Every mark and layout is constructed along strict geometric axes, accented by sharp typographic contrasts.',
      designDirection:
        'Crisp geometric sans typography paired with luminous electric cyan (#64d2ff) and deep navy obsidian. High contrast, generous negative space, and modular layout rules.',
      process:
        '1. Discovery & Mind Mapping around luminescence and digital structure.\n2. 50+ hand-drawn vector iterations in Illustrator.\n3. Brand guideline documentation in Figma.\n4. Mockup staging for print, web, and mobile environments.',
      development:
        'All vector assets exported in high-precision SVG and EPS formats, with strict color profiles for both RGB digital screens and CMYK physical prints.',
      result:
        'A timeless, highly versatile brand identity that scales seamlessly from a 16px favicon to a giant billboard exhibition.',
      reflection:
        'Solid graphic design principles remain the bedrock of all digital mediums. Mastering typography, scale, and proportion in 2D makes web and app design vastly superior.',
      highlights: [
        'Modular vector monogram based on optical geometry',
        'Complete dark-mode and light-mode color token guidelines',
        'Ready-to-use social media kit with 12 reusable layout modules',
      ],
    },
  },
  {
    id: 'pulse-app-concept',
    slug: 'pulse-app-concept',
    title: 'Pulse Mobile Creative Companion',
    clientOrContext: 'Mobile App Concept & UI/UX Case Study',
    category: 'UI/UX',
    year: '2025',
    tagline: 'An intuitive mobile interface for digital creators to capture ideas, organize mood boards, and track creative sprints.',
    description:
      'End-to-end UI/UX case study and interactive mobile prototype featuring gesture-driven navigation, dark-first aesthetics, and seamless visual card organization.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1600&q=85',
    accentColor: '#e58f4c',
    role: 'UI/UX Designer & Mobile App Prototyper',
    projectUrl: '#',
    liveDemoUrl: '#',
    featured: true,
    order: 3,
    tags: ['UI/UX Design', 'App Concept', 'Mobile Interface', 'Figma Prototype'],
    tools: ['Figma', 'FigJam', 'React Native / Expo', 'Tailwind'],
    deliverables: ['User Flow Maps', 'High-Fidelity UI Screens', 'Interactive Clickable Prototype', 'Component Library'],
    metrics: [
      { label: 'Mobile Screens', value: '28 Bespoke UI Views' },
      { label: 'Interaction Prototype', value: '100% Interactive in Figma' },
    ],
    caseStudy: {
      overview:
        'Pulse was designed to solve a common creative friction: ideas strike spontaneously, but existing note and project tools are either too text-heavy or too cumbersome for visual thinkers.',
      challenge:
        'Balancing rapid one-tap media capture (sketches, voice notes, color swatches, URLs) with structured project management without cluttering a compact smartphone screen.',
      concept:
        'A fluid "canvas-first" feed where every note is a visual tile that can be dragged, grouped, and tagged with natural gestures.',
      designDirection:
        'Ergonomic thumb-zone friendly navigation, tactile micro-feedback, soft charcoal cards against deep black backgrounds, and warm amber accents (#e58f4c).',
      process:
        '1. User persona mapping and friction point interviews.\n2. Low-fidelity wireframes in FigJam.\n3. 28 high-fidelity screens designed in Figma with Auto Layout.\n4. Clickable prototype with smart animate transitions and prototype user testing.',
      development:
        'Prototyped interactive components using React Native and Tailwind for realistic mobile feel and verified gesture responsiveness on physical iOS devices.',
      result:
        'A clean, highly acclaimed app concept that demonstrates structured UX thinking, polished visual UI execution, and understanding of mobile ergonomics.',
      reflection:
        'Designing for mobile demands extreme empathy for user attention and ergonomics. Every button position and animation timing makes a massive psychological difference.',
      highlights: [
        'Thumb-zone optimized bottom sheet interactions',
        'Visual mood board canvas with pinch-to-zoom hierarchy',
        'Smart dark-mode contrast optimized for OLED displays',
      ],
    },
  },
  {
    id: 'nexus-generative-canvas',
    slug: 'nexus-generative-canvas',
    title: 'Nexus Experimental Creative Canvas',
    clientOrContext: 'Creative Code & Motion Experiment',
    category: 'Experimental',
    year: '2025',
    tagline: 'An interactive audio-visual canvas exploring kinetic typography, mouse physics, and generative grid geometry.',
    description:
      'An experimental digital playground piece investigating how cursor velocity and user scroll can deform typographic elements in real-time in the browser.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1600&q=85',
    accentColor: '#a78bfa',
    role: 'Creative Coder & Motion Experimenter',
    projectUrl: '#',
    liveDemoUrl: '#',
    githubUrl: 'https://github.com',
    featured: true,
    order: 4,
    tags: ['Creative Coding', 'Canvas Physics', 'Typography Distortion', 'Experimental'],
    tools: ['JavaScript', 'HTML5 Canvas', 'GSAP', 'CSS 3D Transforms'],
    deliverables: ['Live Web Experiment', 'Interactive Physics Playground', 'Reusable Motion Utility Hooks'],
    metrics: [
      { label: 'Interaction Response', value: '< 16ms Frame Budget' },
      { label: 'Physics Modes', value: '4 Dynamic Wave Algorithms' },
    ],
    caseStudy: {
      overview:
        'Nexus is an ongoing digital laboratory piece where I experiment with unconventional web interactions, kinetic typography, and math-driven UI animations.',
      challenge:
        'Achieving continuous 60fps canvas deformation and particle interactions without overloading the browser main thread or causing layout recalculations.',
      concept:
        'Typography as a living elastic membrane that reacts organically to the presence and speed of the user cursor.',
      designDirection:
        'Monochrome minimalism with electric violet gradients (#a78bfa), mathematical grid coordinates, and raw monospaced telemetry data overlays.',
      process:
        '1. Mathematical prototyping of sine-wave displacement curves.\n2. Canvas rendering loop implementation using requestAnimationFrame.\n3. Touch and pointer event velocity interpolation.\n4. Cross-browser performance benchmarking.',
      development:
        'Written in pure TypeScript with lightweight GSAP interpolation helpers, utilizing GPU-accelerated transforms and off-screen canvas buffers.',
      result:
        'A mesmerizing, highly responsive web experiment that delights users and serves as a testing ground for future client website signature animations.',
      reflection:
        'Building raw experiments without rigid constraints is where the most breakthrough creative ideas and technical breakthroughs are born.',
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
    title: 'Graphic Design & Brand Identity',
    category: 'Visual Foundation',
    tagline: 'Distinctive visual identities, logos, marketing graphics, and editorial digital assets.',
    description:
      'I craft cohesive visual languages that make your brand stand out. From logo design and typography systems to social media visual kits and digital promotional assets, every design is built with artistic intent.',
    deliverables: [
      'Logo & Vector Mark Suite',
      'Typography & Color Palette Guidelines',
      'Social Media & Marketing Templates',
      'Digital Banner & Editorial Graphics',
      'Brand Style Guide Documentation',
    ],
    processSnippet: 'Discovery → Visual Moodboards → Vector Iterations → Brand System Guidelines',
    tools: ['Adobe Illustrator', 'Photoshop', 'Figma'],
    featured: true,
    order: 1,
  },
  {
    id: 'srv-02',
    title: 'Website Design & Modern Layouts',
    category: 'Web Experience',
    tagline: 'Modern, responsive websites and landing pages engineered to captivate visitors.',
    description:
      'Designing visually rich, clean, and intuitive web experiences from the ground up. Focused on visual hierarchy, responsive layouts across mobile and desktop, and compelling storytelling that guides user action.',
    deliverables: [
      'High-Fidelity Figma Web Designs',
      'Responsive Mobile & Desktop Wireframes',
      'Custom Design System Tokens',
      'Interactive Clickable Web Prototypes',
    ],
    processSnippet: 'Information Architecture → Wireframes → High-Fidelity UI → Interactive Prototype',
    tools: ['Figma', 'Framer', 'Whimsical'],
    featured: true,
    order: 2,
  },
  {
    id: 'srv-03',
    title: 'AI-Driven Website Building',
    category: 'Modern Development',
    tagline: 'AI-assisted rapid prototyping, modern web development, and prompt-to-production workflows.',
    description:
      'Combining modern AI coding engines with hands-on web engineering to build polished, performant web platforms at lightspeed. You get cutting-edge code architectures with human-crafted design precision.',
    deliverables: [
      'Complete Responsive Next.js / React Site',
      'AI-Accelerated Custom Component Architecture',
      'SEO & Meta Tags Setup',
      'Deployment to Vercel / Netlify with Live URLs',
    ],
    processSnippet: 'AI Scaffolding → Component Engineering → Visual Refinement → Deployment',
    tools: ['Next.js', 'React', 'Tailwind CSS', 'Cursor AI', 'Claude'],
    featured: true,
    order: 3,
  },
  {
    id: 'srv-04',
    title: 'App Concepts & UI Prototyping',
    category: 'Product Design',
    tagline: 'Designing and building app concepts, intuitive interfaces, and digital products.',
    description:
      'Exploring and crafting mobile-first digital products. I design user-friendly mobile interfaces, seamless onboarding flows, and prototype functional components to validate product ideas before full engineering.',
    deliverables: [
      'Mobile UI Screen Kits',
      'User Flow & Navigation Architecture',
      'Interactive Figma & React Native Prototypes',
      'Component Specs & Design Handoffs',
    ],
    processSnippet: 'User Flow Mapping → Low-Fi Wireframes → Component Design → Functional Prototype',
    tools: ['Figma', 'React Native', 'Expo'],
    featured: true,
    order: 4,
  },
  {
    id: 'srv-05',
    title: 'UI/UX Design Systems',
    category: 'Interface Architecture',
    tagline: 'User-centered interface design, wireframing, component libraries, and UX flows.',
    description:
      'Transforming complex digital ideas into effortless, enjoyable user experiences. Through thoughtful wireframing, heuristic evaluations, and scalable design token systems, I ensure your users love every interaction.',
    deliverables: [
      'User Journey & Flow Diagrams',
      'Scalable Design System & Component Library',
      'Interactive UI States & Micro-interactions',
      'Usability & Accessibility Audits',
    ],
    processSnippet: 'UX Research → Wireframing → Design System Creation → Usability Testing',
    tools: ['Figma', 'FigJam', 'Tokens Studio'],
    featured: true,
    order: 5,
  },
  {
    id: 'srv-06',
    title: 'Creative Digital Experiences & Motion',
    category: 'Interactive Media',
    tagline: 'Animated web showcases, scroll-driven interactions, and experimental interfaces.',
    description:
      'Taking standard web pages and transforming them into cinematic, memorable digital experiences with GSAP timelines, smooth virtual scrolling, kinetic typography, and playful physics interactions.',
    deliverables: [
      'Scroll-Driven Reveal Choreography',
      'Custom Physics Cursors & Hover States',
      'Micro-interaction Animations',
      'Interactive Web Canvas Experiments',
    ],
    processSnippet: 'Motion Concepting → GSAP Choreography → Performance Optimization → Polish',
    tools: ['GSAP', 'Lenis Scroll', 'CSS Transforms', 'Web Audio API'],
    featured: true,
    order: 6,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    phaseName: 'DISCOVER',
    title: 'Understanding Vision & Creative Scope',
    description:
      'We begin by diving deep into the core purpose, target audience, aesthetic inspirations, and functional goals. We establish the emotional tone and creative constraints.',
    activities: [
      'Define project objectives and creative boundaries',
      'Curate visual moodboards and typography references',
      'Analyze audience needs and functional benchmarks',
      'Establish milestones and deliverables roadmap',
    ],
    keyOutcome: 'Clear creative direction brief & curated aesthetic moodboard',
    tools: ['FigJam', 'Notion', 'Moodboard Boards'],
  },
  {
    number: '02',
    phaseName: 'THINK',
    title: 'Information Architecture & UX Strategy',
    description:
      'Before opening design software or writing code, we structure the user journey. We map out content hierarchy, wireframes, and navigational flow for effortless clarity.',
    activities: [
      'Map user flows and content structure',
      'Create low-fidelity wireframe blueprints',
      'Determine key interaction touchpoints and CTAs',
      'Plan scalable component hierarchy',
    ],
    keyOutcome: 'Approved wireframe blueprint & UX flow architecture',
    tools: ['Figma', 'Whimsical', 'User Flow Maps'],
  },
  {
    number: '03',
    phaseName: 'DESIGN',
    title: 'Visual Craft & High-Fidelity Design',
    description:
      'This is where ideas take high-fidelity form. I craft custom typography scales, color palettes, sleek dark surfaces, glassmorphism layers, and responsive UI layouts.',
    activities: [
      'Design high-fidelity desktop and mobile layouts',
      'Build reusable design token & component library',
      'Design custom graphics, iconography, and visual assets',
      'Create interactive clickable prototype in Figma',
    ],
    keyOutcome: 'Complete high-fidelity design system & interactive prototype',
    tools: ['Figma', 'Adobe Illustrator', 'Photoshop'],
  },
  {
    number: '04',
    phaseName: 'BUILD',
    title: 'AI-Assisted Development & Engineering',
    description:
      'Translating design into clean, modern code. Leveraging AI coding engines for rapid scaffolding, paired with hands-on React/Next.js engineering and semantic structure.',
    activities: [
      'Setup modular Next.js / React component architecture',
      'Integrate Tailwind CSS styling and responsive grid rules',
      'Implement data models for future CMS expandability',
      'Ensure cross-device layout precision',
    ],
    keyOutcome: 'Fully functional, responsive code repository',
    tools: ['Next.js', 'React', 'Cursor AI', 'Claude', 'TypeScript'],
  },
  {
    number: '05',
    phaseName: 'REFINE',
    title: 'Motion Choreography & Performance Polish',
    description:
      'Elevating the build into an extraordinary experience. We layer in GSAP scroll triggers, kinetic typography, custom cursor physics, and audit speed and accessibility.',
    activities: [
      'Fine-tune scroll-driven animations and ease curves',
      'Integrate custom cursor states and magnetic hover effects',
      'Audit performance, Core Web Vitals, and Lighthouse metrics',
      'Ensure reduced-motion and keyboard accessibility compliance',
    ],
    keyOutcome: '60fps animated digital experience with zero layout shift',
    tools: ['GSAP', 'Lenis Smooth Scroll', 'Chrome DevTools'],
  },
  {
    number: '06',
    phaseName: 'LAUNCH',
    title: 'Deployment, SEO & Future Handoff',
    description:
      'The experience goes live. We configure production hosting, structured SEO metadata, social share previews, and provide documentation for easy future updates.',
    activities: [
      'Deploy to high-speed global CDN (Vercel / Netlify)',
      'Configure OpenGraph metadata and search engine indexing',
      'Test live URLs across Safari, Chrome, Edge, iOS, and Android',
      'Deliver organized assets and CMS guidelines for easy edits',
    ],
    keyOutcome: 'Live published digital experience ready to share with the world',
    tools: ['Vercel', 'Git & GitHub', 'Google Search Console'],
  },
];

export const AI_CREATIVE_NODES: AICreativeNode[] = [
  {
    id: 'node-01',
    title: 'Human Vision & Taste',
    category: 'Human Creativity',
    description: 'Setting creative direction, artistic intuition, emotional resonance, typography choice, and storytelling.',
    role: 'The Captain & Curator',
    tools: ['Artistic Vision', 'Design Taste', 'Empathy', 'Critical Judgment'],
    icon: 'Eye',
  },
  {
    id: 'node-02',
    title: 'AI Velocity & Exploration',
    category: 'AI Acceleration',
    description: 'Rapidly generating design variations, scaffolding complex code structures, and brainstorming experimental concepts.',
    role: 'The Creative Multiplier',
    tools: ['Cursor AI', 'Claude 3.7', 'Midjourney', 'v0 by Vercel', 'ChatGPT'],
    icon: 'Zap',
  },
  {
    id: 'node-03',
    title: 'Refined Digital Experience',
    category: 'Creative Output',
    description: 'Human-crafted precision combined with AI acceleration to produce award-quality websites, brands, and apps.',
    role: 'The Final Masterpiece',
    tools: ['Next.js Web Platforms', 'Brand Systems', 'Interactive Prototypes'],
    icon: 'Sparkles',
  },
];

export const PLAYGROUND_EXPERIMENTS: Experiment[] = [
  {
    id: 'exp-01',
    title: 'Kinetic Typography Velocity Grid',
    category: 'Motion Study',
    description: 'A study exploring how scroll velocity and cursor proximity mathematically warp typography in real-time.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=85',
    tools: ['GSAP', 'CSS 3D Transforms', 'TypeScript'],
    url: '#',
    date: 'February 2025',
    featured: true,
    interactiveNote: 'Hover and drag cursor across the card to test velocity inertia.',
  },
  {
    id: 'exp-02',
    title: 'AI Prompt-to-Layout Engine Experiment',
    category: 'AI Prototype',
    description: 'Testing prompt engineering workflows to rapidly generate responsive editorial CSS grid configurations.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=85',
    tools: ['Claude 3.7', 'Tailwind CSS', 'Next.js'],
    url: '#',
    date: 'January 2025',
    featured: true,
    interactiveNote: 'Scaffolded a complete multi-column layout in under 15 minutes.',
  },
  {
    id: 'exp-03',
    title: 'Glassmorphism Audio Visualizer Widget',
    category: 'UI Experiment',
    description: 'A compact floating ambient sound widget with generative frequency bars and smooth CSS backdrop filters.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=85',
    tools: ['Web Audio API', 'Canvas 2D', 'CSS Glass'],
    url: '#',
    date: 'December 2024',
    featured: true,
    interactiveNote: 'Integrated directly into Sakib’s Creation navigation bar.',
  },
  {
    id: 'exp-04',
    title: 'Mobile Bottom Sheet Gestural Prototype',
    category: 'App Concept',
    description: 'Exploring spring-physics bottom sheets and haptic visual cues for mobile creator workflows.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=85',
    tools: ['Figma Smart Animate', 'React Native'],
    url: '#',
    date: 'November 2024',
    featured: false,
    interactiveNote: 'Smooth rubber-band drag constraints on mobile touch.',
  },
];

export const TOOLS_MATRIX: ToolItem[] = [
  // Design
  { id: 't-01', name: 'Adobe Photoshop', category: 'Design', proficiency: 'Daily Driver', icon: 'Image', role: 'Digital image editing, photo manipulation, texture creation, and visual compositing' },
  { id: 't-02', name: 'Adobe Illustrator', category: 'Design', proficiency: 'Daily Driver', icon: 'Vector', role: 'Vector graphics, logo design, iconography, and brand identity manuals' },
  { id: 't-03', name: 'Figma', category: 'Design', proficiency: 'Daily Driver', icon: 'Figma', role: 'UI/UX design, responsive layouts, design token systems, and interactive prototypes' },
  { id: 't-04', name: 'Adobe Premiere Pro', category: 'Design', proficiency: 'Proficient', icon: 'Video', role: 'Video editing, pacing, color correction, and promotional video teasers' },
  { id: 't-05', name: 'Adobe After Effects', category: 'Design', proficiency: 'Learning', icon: 'Film', role: 'Motion graphics, kinetic typography, and animated micro-assets' },

  // AI Tools
  { id: 't-06', name: 'Cursor AI', category: 'AI', proficiency: 'Daily Driver', icon: 'Bot', role: 'AI-assisted code development, refactoring, and rapid component generation' },
  { id: 't-07', name: 'Claude (Anthropic)', category: 'AI', proficiency: 'Core Workflow', icon: 'Sparkles', role: 'Complex code architecture, creative ideation, and technical reasoning' },
  { id: 't-08', name: 'Midjourney', category: 'AI', proficiency: 'Daily Driver', icon: 'Palette', role: 'Generative visual exploration, texture synthesis, and concept moodboards' },
  { id: 't-09', name: 'v0 by Vercel', category: 'AI', proficiency: 'Daily Driver', icon: 'Layout', role: 'Rapid UI component generation and modern layout prototyping' },
  { id: 't-10', name: 'ChatGPT / OpenAI', category: 'AI', proficiency: 'Daily Driver', icon: 'MessageSquare', role: 'Creative brainstorming, copy drafting, and workflow automation' },

  // Web Development
  { id: 't-11', name: 'Next.js & React', category: 'Web', proficiency: 'Core Workflow', icon: 'Globe', role: 'Production web framework for scalable, server-rendered and static digital experiences' },
  { id: 't-12', name: 'TypeScript & JavaScript', category: 'Web', proficiency: 'Daily Driver', icon: 'Code', role: 'Type-safe programming for interactive UI components and client logic' },
  { id: 't-13', name: 'Tailwind CSS', category: 'Web', proficiency: 'Daily Driver', icon: 'Layers', role: 'Utility-first modern CSS styling and responsive design token systems' },
  { id: 't-14', name: 'GSAP & ScrollTrigger', category: 'Web', proficiency: 'Proficient', icon: 'Sparkles', role: 'High-performance scroll animations, timelines, and kinematic physics' },
  { id: 't-15', name: 'Git & GitHub', category: 'Web', proficiency: 'Daily Driver', icon: 'GitBranch', role: 'Version control, repository management, and continuous deployment' },

  // App & UI/UX
  { id: 't-16', name: 'React Native & Expo', category: 'App & UI/UX', proficiency: 'Learning', icon: 'Smartphone', role: 'Cross-platform mobile app development and interactive product prototypes' },
  { id: 't-17', name: 'Framer', category: 'App & UI/UX', proficiency: 'Proficient', icon: 'Zap', role: 'Interactive website publishing, visual CMS, and micro-animations' },
  { id: 't-18', name: 'FigJam & Whimsical', category: 'App & UI/UX', proficiency: 'Daily Driver', icon: 'Grid', role: 'User flow mapping, information architecture, and collaborative wireframing' },
];

export const LEARNING_JOURNEY: JourneyMilestone[] = [
  {
    id: 'm-01',
    date: '2023 — Foundations',
    title: 'Graphic Design & Visual Composition Mastery',
    status: 'Mastered',
    category: 'Graphic Design',
    description:
      'Immersed deeply in fundamental visual design principles: typography hierarchy, color psychology, vector art, and brand identity systems using Photoshop and Illustrator.',
    relatedFocus: 'Visual Storytelling & Brand Identity',
  },
  {
    id: 'm-02',
    date: 'Early 2024 — Expansion',
    title: 'Discovering AI-Driven Web Building',
    status: 'Mastered',
    category: 'AI & Web',
    description:
      'Began leveraging modern AI tools (Claude, Cursor, v0) to bridge visual design into live code. Learned how AI empowers solo creators to build rich web platforms at lightning speed.',
    relatedFocus: 'Prompt-to-Code & Rapid Prototyping',
  },
  {
    id: 'm-03',
    date: 'Mid 2024 — Engineering',
    title: 'Modern Frontend Web Development',
    status: 'Building',
    category: 'Web Development',
    description:
      'Mastered Next.js, React, TypeScript, and Tailwind CSS. Focused on writing clean, modular component architectures and dynamic CMS-ready data structures.',
    relatedFocus: 'Next.js, TypeScript & Component Systems',
  },
  {
    id: 'm-04',
    date: 'Late 2024 — Motion & Experience',
    title: 'GSAP Animation Choreography & Custom Interactions',
    status: 'Building',
    category: 'Motion & UX',
    description:
      'Integrated smooth scrolling (Lenis), scroll-triggered timelines (GSAP), custom cursors, and magnetic button physics to transform static websites into cinematic experiences.',
    relatedFocus: 'Kinetic Typography & Smooth Scroll Choreography',
  },
  {
    id: 'm-05',
    date: '2025 — Present Focus',
    title: 'UI/UX Mastery & Mobile App Prototyping',
    status: 'Learning',
    category: 'UI/UX & Apps',
    description:
      'Currently studying deep user experience design, mobile ergonomics, design token systems in Figma, and prototyping mobile app concepts in React Native.',
    relatedFocus: 'Mobile App Architecture & User Research',
  },
  {
    id: 'm-06',
    date: '2025+ — Next Horizon',
    title: 'Multi-Disciplinary Digital Creator & Product Builder',
    status: 'Exploring',
    category: 'Future Frontier',
    description:
      'Continuously building, continuously learning. Exploring 3D spatial web interactions, standalone AI micro-products, and interactive digital experiences for global clients.',
    relatedFocus: 'Full-Spectrum Digital Product Creation',
  },
];
