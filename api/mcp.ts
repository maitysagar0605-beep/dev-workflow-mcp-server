import { Hono } from "hono";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createWorkflowMcpServer } from "../src/server.js";

const app = new Hono();

app.all("/api/mcp", async (c) => {
  const authHeader = c.req.header("authorization");
  const expectedKey = process.env.MCP_API_KEY;

  if (expectedKey && authHeader !== `Bearer ${expectedKey}`) {
    return c.json({ error: "Unauthorized MCP client" }, 401);
  }

  const server = createWorkflowMcpServer();
  const transport = new WebStandardStreamableHTTPServerTransport({});

  await server.connect(transport);
  return transport.handleRequest(c.req.raw);
});

export default app;