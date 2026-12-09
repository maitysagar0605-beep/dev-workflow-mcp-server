import { Hono } from "hono";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { createWorkflowMcpServer } from "./server.js";

const app = new Hono();
app.get("/", (c) => {
  return c.html(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>dev-workflow-mcp-server</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #0B0D0E; color: #f3f4f6; max-width: 680px; margin: 4rem auto; padding: 0 1.5rem; line-height: 1.6; }
    .card { background: #121212; border: 1px solid #ffcc00; border-radius: 12px; padding: 1.75rem; }
    h1 { color: #ffcc00; margin-top: 0; font-size: 1.5rem; }
    code { background: #222; color: #39FF14; padding: 0.2rem 0.45rem; border-radius: 6px; }
    li { margin: 0.4rem 0; }
  </style>
</head>
<body>
  <div class="card">
    <h1>dev-workflow-mcp-server (v1.0.0)</h1>
    <p>Status: <strong>Online</strong> &middot; Transport: <code>Streamable HTTP</code></p>
    <p>MCP Endpoint: <code>https://dev-workflow-mcp-server.vercel.app/api/mcp</code></p>
    <h3>Available MCP Tools</h3>
    <ul>
      <li><code>get_github_repos</code> &mdash; Fetch recent public repositories for a GitHub user</li>
      <li><code>audit_repo_readme</code> &mdash; Analyze repository README structure and portfolio readiness</li>
      <li><code>query_dsa_progress</code> &mdash; Filter DSA 155-problem sprint progress by pattern and status</li>
    </ul>
    <p>Connect via <strong>MCP Inspector</strong>, <strong>Cursor</strong>, or <strong>VS Code</strong> using <code>Authorization: Bearer &lt;MCP_API_KEY&gt;</code>.</p>
  </div>
</body>
</html>`);
});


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