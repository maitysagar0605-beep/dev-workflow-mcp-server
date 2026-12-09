export interface GitHubRepoSummary {
  name: string;
  fullName: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  updatedAt: string;
  htmlUrl: string;
}

export interface RepoReadmeAudit {
  owner: string;
  repo: string;
  hasReadme: boolean;
  wordCount: number;
  detectedSections: string[];
  missingSections: string[];
  portfolioReady: boolean;
}

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface DsaProblemRecord {
  lcNumber: number;
  title: string;
  pattern: string;
  difficulty: DifficultyLevel;
  solved: boolean;
  timeComplexity: string;
}

export interface DsaProgressSummary {
  totalTracked: number;
  solvedCount: number;
  unsolvedCount: number;
  completionPercentage: number;
  recommendedNext: DsaProblemRecord[];
}