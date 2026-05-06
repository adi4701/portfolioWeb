export interface PersonalInfo {
  name: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  linkedIn: string;
  github: string;
  university: string;
  currentRole: string;
}

export interface Project {
  name: string;
  stack: string;
  description: string;
  tag: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface PortfolioData {
  personal: PersonalInfo;
  bio: string;
  projects: Project[];
  skills: SkillGroup[];
  learning: string[];
}
