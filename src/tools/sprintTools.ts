import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { QueryDsaProgressSchema } from '../types/schemas.js';
import { getDsaProgress } from '../services/dsaService.js';

export function registerSprintTools(server: McpServer): void {
  server.tool(
    'query_dsa_progress',
    'Filters the 155-problem DSA sheet by pattern or solved status and returns recommended next problems.',
    QueryDsaProgressSchema.shape,
    async ({ pattern, onlyUnsolved }) => {
      const summary = getDsaProgress(pattern, onlyUnsolved);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(summary, null, 2),
          },
        ],
      };
    }
  );
}