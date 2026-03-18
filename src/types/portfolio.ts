export interface SocialLinks {
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface PersonalInfo {
  fullName: string;
  title: string;
  email: string;
  phone?: string;
  location?: string;
  bio: string;
  profileImage?: string;
  socialLinks: SocialLinks;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements: string[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  image?: string;
}

export type SkillCategory = 'technical' | 'soft' | 'language' | 'tool';
export type ProficiencyLevel = 1 | 2 | 3 | 4;

export interface SkillEntry {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: ProficiencyLevel;
}

export interface PortfolioMetadata {
  version: string;
  lastSaved: string;
  isComplete: boolean;
}

export interface PortfolioData {
  metadata: PortfolioMetadata;
  personal: PersonalInfo;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  skills: SkillEntry[];
}

export const PROFICIENCY_LABELS: Record<ProficiencyLevel, string> = {
  1: 'Beginner',
  2: 'Intermediate',
  3: 'Advanced',
  4: 'Expert',
};

export const PROFICIENCY_PERCENTAGES: Record<ProficiencyLevel, number> = {
  1: 25,
  2: 50,
  3: 75,
  4: 100,
};

export const CATEGORY_LABELS: Record<SkillCategory, string> = {
  technical: 'Technical',
  soft: 'Soft Skills',
  language: 'Languages',
  tool: 'Tools',
};

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  metadata: {
    version: '1.0',
    lastSaved: new Date().toISOString(),
    isComplete: false,
  },
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    profileImage: '',
    socialLinks: {
      linkedin: '',
      github: '',
      website: '',
    },
  },
  education: [],
  experience: [],
  projects: [],
  skills: [],
};
