import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  AuditRepoReadmeSchema,
  GetGitHubReposSchema,
} from '../types/schemas.js';
import {
  auditRepositoryReadme,
  fetchUserRepos,
} from '../services/githubService.js';

export function registerRepoTools(server: McpServer): void {
  server.tool(
    'get_github_repos',
    'Fetch public GitHub repositories and primary tech stacks for a developer.',
    GetGitHubReposSchema.shape,
    async ({ username, limit }) => {
      try {
        const repos = await fetchUserRepos(username, limit);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(repos, null, 2),
            },
          ],
        };
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : 'Unknown GitHub API error';
        return {
          isError: true,
          content: [{ type: 'text', text: message }],
        };
      }
    }
  );

  server.tool(
    'audit_repo_readme',
    'Retrieves repository metadata and README content to evaluate portfolio readiness and missing sections.',
    AuditRepoReadmeSchema.shape,
    async ({ owner, repo }) => {
      try {
        const audit = await auditRepositoryReadme(owner, repo);
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(audit, null, 2),
            },
          ],
        };
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : 'Unknown README audit error';
        return {
          isError: true,
          content: [{ type: 'text', text: message }],
        };
      }
    }
  );
}