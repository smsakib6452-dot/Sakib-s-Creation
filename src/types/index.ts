export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon?: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  email: string;
  whatsapp: string;
  location: string;
  availability: string;
  socials: SocialLink[];
}

export interface SkillCategoryGroup {
  id: string;
  category: 'DESIGN' | 'WEB' | 'PRODUCT' | 'CREATIVE TECHNOLOGY';
  tagline: string;
  skills: {
    name: string;
    description: string;
    tools: string[];
    icon?: string;
  }[];
}

export interface Skill {
  id: string;
  name: string;
  category: 'DESIGN' | 'WEB' | 'PRODUCT' | 'CREATIVE TECHNOLOGY';
  description: string;
  icon: string;
  tools: string[];
  featured?: boolean;
  order: number;
}

export type ProjectStatusType =
  | 'Live Project'
  | 'Client Project'
  | 'Personal Project'
  | 'Concept Project'
  | 'Experimental Project';

export interface ProjectCaseStudy {
  overview: string;
  challenge: string;
  approach: string;
  design: string;
  development: string;
  result: string;
  reflection?: string;
  highlights?: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  clientOrContext: string;
  projectType: ProjectStatusType;
  category: 'Brand Design' | 'Website' | 'UI/UX' | 'Experimental' | 'Graphic Design';
  year: string;
  tagline: string;
  description: string;
  image: string;
  gallery?: string[];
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
  caseStudy?: ProjectCaseStudy;
}

export interface ServiceOffering {
  id: string;
  number: string;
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
  phaseName: string;
  title: string;
  shortSummary: string;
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
  category: 'Motion Study' | 'AI Prototype' | 'UI Experiment' | 'App Concept';
  description: string;
  image: string;
  tools: string[];
  url?: string;
  date: string;
  featured: boolean;
  interactiveNote?: string;
}

export interface JourneyMilestone {
  id: string;
  year: string;
  title: string;
  category: string;
  description: string;
  focusArea: string;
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

export interface DesignWorkImage {
  gridSrc: string;
  fullSrc: string;
  width: number;
  height: number;
  alt: string;
}

export interface DesignWorkItem {
  id: string;
  group: 'infinity' | 'logos';
  title: string;
  client: string;
  type: string;
  isLogoCard?: boolean;
  images: DesignWorkImage[];
}

