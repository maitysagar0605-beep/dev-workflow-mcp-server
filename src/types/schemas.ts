import { z } from 'zod';

export const GetGitHubReposSchema = z.object({
  username: z
    .string()
    .min(1, 'GitHub username cannot be empty')
    .describe('GitHub username to inspect'),
  limit: z
    .number()
    .int()
    .min(1)
    .max(20)
    .default(6)
    .describe('Max repositories to return (1-20)'),
});

export const AuditRepoReadmeSchema = z.object({
  owner: z
    .string()
    .min(1, 'Repository owner is required')
    .describe('GitHub username or organization that owns the repository'),
  repo: z
    .string()
    .min(1, 'Repository name is required')
    .describe('Name of the GitHub repository to audit'),
});

export const QueryDsaProgressSchema = z.object({
  pattern: z
    .string()
    .min(1)
    .optional()
    .describe('Optional DSA pattern filter (e.g., Sliding Window, Two Pointers, Dynamic Programming)'),
  onlyUnsolved: z
    .boolean()
    .default(false)
    .describe('When true, returns only unsolved problems from the 155-problem DSA sheet'),
});

export type GetGitHubReposInput = z.infer<typeof GetGitHubReposSchema>;
export type AuditRepoReadmeInput = z.infer<typeof AuditRepoReadmeSchema>;
export type QueryDsaProgressInput = z.infer<typeof QueryDsaProgressSchema>;