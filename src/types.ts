export interface Skill {
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface SkillGap {
  skill: string;
  priority: 'High' | 'Medium' | 'Low';
  reason: string;
}

export interface LearningPhase {
  title: string;
  duration: string;
  topics: string[];
  resources?: { title: string; url: string }[];
}

export interface CareerPath {
  title: string;
  matchScore: number;
  description: string;
  potentialRoles: string[];
}

export interface JobMatch {
  title: string;
  company: string;
  location: string;
  matchScore: number;
  reason: string;
}

export interface UserProfile {
  name: string;
  summary: string;
  skills: Skill[];
  experienceLevel: string;
  strengths: string[];
  weaknesses: string[];
  suggestedPaths: CareerPath[];
  skillGaps: SkillGap[];
  roadmap: LearningPhase[];
}
