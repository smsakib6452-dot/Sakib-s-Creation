export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon?: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  email: string;
  location: string;
  availability: string;
  socials: SocialLink[];
}

export interface Skill {
  id: string;
  name: string;
  category: 'Graphic Design' | 'AI Website Building' | 'Web Development' | 'App Building' | 'UI/UX Design' | 'Creative & Motion' | 'AI Tools';
  description: string;
  icon: string;
  level: 'Exploring' | 'Practicing' | 'Proficient' | 'Advanced';
  tools: string[];
  featured?: boolean;
  order: number;
}

export interface CaseStudySection {
  number: string;
  title: string;
  subtitle?: string;
  content: string;
  bullets?: string[];
  image?: string;
  quote?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  clientOrContext: string;
  category: 'Graphic Design' | 'AI Website' | 'Web & App' | 'UI/UX' | 'Experimental';
  year: string;
  tagline: string;
  description: string;
  image: string;
  gallery?: string[];
  videoThumb?: string;
  accentColor?: string;
  role: string;
  projectUrl?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
  tags: string[];
  tools: string[];
  deliverables: string[];
  metrics?: { label: string; value: string }[];
  caseStudy?: {
    overview: string;
    challenge: string;
    concept: string;
    designDirection: string;
    process: string;
    development: string;
    result: string;
    reflection: string;
    highlights?: string[];
    sections?: CaseStudySection[];
  };
}

export interface ServiceOffering {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  deliverables: string[];
  processSnippet: string;
  tools: string[];
  featured?: boolean;
  order: number;
}

export interface ProcessStep {
  number: string;
  title: string;
  phaseName: string;
  description: string;
  activities: string[];
  keyOutcome: string;
  tools: string[];
}

export interface AICreativeNode {
  id: string;
  title: string;
  category: 'Human Creativity' | 'AI Acceleration' | 'Creative Output';
  description: string;
  role: string;
  tools: string[];
  icon: string;
}

export interface Experiment {
  id: string;
  title: string;
  category: 'UI Experiment' | 'AI Prototype' | 'Web Canvas' | 'App Concept' | 'Motion Study';
  description: string;
  image: string;
  tools: string[];
  url?: string;
  date: string;
  featured: boolean;
  interactiveNote?: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: 'Design' | 'AI' | 'Web' | 'App & UI/UX';
  proficiency: 'Learning' | 'Daily Driver' | 'Proficient' | 'Core Workflow';
  icon: string;
  role: string;
  url?: string;
  featured?: boolean;
}

export interface JourneyMilestone {
  id: string;
  date: string;
  title: string;
  status: 'Learning' | 'Practicing' | 'Building' | 'Exploring' | 'Mastered';
  category: string;
  description: string;
  relatedFocus: string;
}

export interface FocusPillar {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  skills: string[];
  image: string;
}
