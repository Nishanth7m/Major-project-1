
export interface ProjectDetails {
  name: string;
  tagline: string;
  purpose: string;
  targetAudience: string;
  frontendTech: string[];
  backendTech: string[];
  databaseTech: string[];
  keyFeatures: string[];
  challenges: Array<{ challenge: string; solution: string }>;
  apiEndpoints: Array<{ path: string; method: string; description: string }>;
}

export interface DemoScript {
  intro: string;
  frontendSection: string;
  backendSection: string;
  dbSection: string;
  challengesSection: string;
  conclusion: string;
  qaPrep: Array<{ question: string; answer: string }>;
}

export type ViewState = 'setup' | 'dashboard' | 'presentation';
