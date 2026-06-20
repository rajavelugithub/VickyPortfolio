export interface Project {
  id: string;
  title: string;
  description: string;
  bulletPoints: string[];
  techStack: string[];
  category: 'Cloud & DevOps' | 'Web Development';
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Web Development' | 'Cloud' | 'DevOps & Systems';
  iconName: string;
  level: number; // 0-100 percentage
  details?: string;
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  score: string;
  type: 'College' | 'High School' | 'Secondary School';
}

export interface Certification {
  title: string;
  issuer: string;
}

export interface Achievement {
  title: string;
  detail: string;
}
