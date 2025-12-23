/**
 * Core TypeScript interfaces for Data Science Portfolio
 */

export type ProjectCategory = 'machine-learning' | 'nlp' | 'data-analysis' | 'web-dev' | 'cloud';

export type AspectRatio = 'portrait' | 'landscape' | 'square';

export interface ProjectImage {
  id: string;
  src: string;
  alt: string;
  aspectRatio: AspectRatio;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  coverImage: string;
  images: ProjectImage[];
  description: string;
  technologies?: string[];
  accuracy?: string;
  location?: string;
  slug: string;
  github?: string;
}

export interface ProfileInfo {
  name: string;
  tagline: string;
  heroIntroduction: string;
  biography: string;
  approach: string;
  certifications: string[];
  skills: {
    programming: string[];
    webDev: string[];
    dataAnalysis: string[];
    cloud: string[];
    projectManagement: string[];
  };
  education: {
    degree: string;
    institution: string;
    years: string;
    specialization?: string;
  }[];
  location: string;
  email: string;
  phone: string;
  availability: string;
  socialLinks: {
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
  portraitImage: string;
}

// Keep backward compatibility
export type PhotographerInfo = ProfileInfo;

export interface ContactSubmission {
  name: string;
  email: string;
  projectType: 'collaboration' | 'opportunity' | 'consultation';
  message: string;
  timestamp: Date;
}
