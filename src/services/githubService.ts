import type { GitHubRepoSummary, RepoReadmeAudit } from '../types/workflow.js';

interface GitHubApiRepoResponse {
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  html_url: string;
}

interface GitHubApiReadmeResponse {
  content?: string;
  encoding?: string;
}

function buildGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'dev-workflow-mcp-server',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  const token = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }).process?.env?.GITHUB_TOKEN;
  if (token && token.trim().length > 0 && token !== 'your_github_fine_grained_pat_here') {
    headers.Authorization = `Bearer ${token.trim()}`;
  }

  return headers;
}

export async function fetchUserRepos(
  username: string,
  limit: number
): Promise<GitHubRepoSummary[]> {
  const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=${limit}`;
  const response = await fetch(url, { headers: buildGitHubHeaders() });

  if (!response.ok) {
    throw new Error(
      `GitHub API error (${response.status} ${response.statusText}) while fetching repositories for "${username}".`
    );
  }

  const rawRepos = (await response.json()) as GitHubApiRepoResponse[];

  return rawRepos.map((repo) => ({
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description,
    language: repo.language,
    stargazersCount: repo.stargazers_count,
    updatedAt: repo.updated_at,
    htmlUrl: repo.html_url,
  }));
}

export async function auditRepositoryReadme(
  owner: string,
  repo: string
): Promise<RepoReadmeAudit> {
  const url = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/readme`;
  const response = await fetch(url, { headers: buildGitHubHeaders() });

  const expectedSections = [
    'Overview',
    'Features',
    'Tech Stack',
    'Installation',
    'Usage',
  ];

  if (response.status === 404) {
    const repoCheck = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      { headers: buildGitHubHeaders() }
    );
    if (!repoCheck.ok) {
      throw new Error(
        `Repository "${owner}/${repo}" was not found on GitHub (${repoCheck.status}).`
      );
    }

    return {
      owner,
      repo,
      hasReadme: false,
      wordCount: 0,
      detectedSections: [],
      missingSections: expectedSections,
      portfolioReady: false,
    };
  }

  if (!response.ok) {
    throw new Error(
      `GitHub API error (${response.status} ${response.statusText}) while auditing README for "${owner}/${repo}".`
    );
  }

  const payload = (await response.json()) as GitHubApiReadmeResponse;
  const decodedContent =
    payload.content && payload.encoding === 'base64'
      ? new TextDecoder().decode(
          Uint8Array.from(
            atob(payload.content.replace(/\s+/g, '')),
            (character) => character.charCodeAt(0)
          )
        )
      : '';

  const words = decodedContent
    .trim()
    .split(/\s+/)
    .filter((word: string) => word.length > 0);

  const lowerContent = decodedContent.toLowerCase();
  const detectedSections = expectedSections.filter((section) =>
    lowerContent.includes(section.toLowerCase())
  );
  const missingSections = expectedSections.filter(
    (section) => !detectedSections.includes(section)
  );

  return {
    owner,
    repo,
    hasReadme: true,
    wordCount: words.length,
    detectedSections,
    missingSections,
    portfolioReady: words.length >= 80 && missingSections.length <= 2,
  };
}