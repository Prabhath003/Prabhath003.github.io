// Portfolio content types

export interface Update {
  id: string;
  title: string;
  description: string;
  date?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
  tags: string[];
  year?: string;
  /** Where it was built, e.g. "GiKA.ai" or "Personal" */
  context?: string;
  link?: string;
  github?: string;
  image?: string;
}

export interface Role {
  title: string;
  period: string;
  highlights: string[];
}

export interface Experience {
  company: string;
  summary?: string;
  roles: Role[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Achievement {
  title: string;
  detail: string;
  year: string;
}

export interface Education {
  school: string;
  degree: string;
  grade: string;
  period: string;
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  date: string;
  link?: string;
}

export interface NavItem {
  id: string;
  label: string;
  question: string;
  href: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  twitter?: string;
  instagram?: string;
  calendly: string;
}
