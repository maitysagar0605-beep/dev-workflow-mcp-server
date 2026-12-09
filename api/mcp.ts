import { Hono } from 'hono';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { createWorkflowMcpServer } from '../src/server.js';

declare const process: { env: Record<string, string | undefined> };

const app = new Hono().basePath('/api');

app.all('/mcp', async (c) => {
  const expectedKey = process.env.MCP_API_KEY;
  if (
    expectedKey &&
    expectedKey.trim().length > 0 &&
    expectedKey !== 'your_local_dev_secret_key_here'
  ) {
    const authHeader = c.req.header('Authorization');
    if (authHeader !== `Bearer ${expectedKey.trim()}`) {
      return c.json({ error: 'Unauthorized MCP client' }, 401);
    }
  }

  const server = createWorkflowMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({
    // Omitting sessionIdGenerator enables stateless mode for Vercel Serverless.
  });

  await server.connect(transport);
  return transport.handleRequest(c.req.raw);
});

export const GET = (request: Request) => app.fetch(request);
export const POST = (request: Request) => app.fetch(request);
export const DELETE = (request: Request) => app.fetch(request);