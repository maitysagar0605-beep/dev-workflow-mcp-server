import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { registerRepoTools } from './tools/repoTools.js';
import { registerSprintTools } from './tools/sprintTools.js';

export function createWorkflowMcpServer(): McpServer {
  const server = new McpServer({
    name: 'dev-workflow-mcp-server',
    version: '1.0.0',
  });

  registerRepoTools(server);
  registerSprintTools(server);

  return server;
}