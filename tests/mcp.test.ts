/// <reference types="node" />

import { describe, it, expect, beforeAll } from 'vitest';
import app from '../src/index.js';

describe('dev-workflow-mcp-server API & Auth', () => {
  beforeAll(() => {
    process.env.MCP_API_KEY = 'test-secret-key';
    process.env.GITHUB_TOKEN = 'ghp_dummy_token_for_unit_tests';
  });

  it('returns 401 Unauthorized when Authorization header is missing', async () => {
    const res = await app.request('/api/mcp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
    });

    expect(res.status).toBe(401);
  });

  it('returns 401 Unauthorized when Bearer token is invalid', async () => {
    const res = await app.request('/api/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer wrong-token',
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
    });

    expect(res.status).toBe(401);
  });

  it('responds to MCP initialize handshake with valid Bearer token', async () => {
    const res = await app.request('/api/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        Authorization: 'Bearer test-secret-key',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: {
          protocolVersion: '2024-11-05',
          capabilities: {},
          clientInfo: { name: 'vitest-client', version: '1.0.0' },
        },
      }),
    });

    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain('dev-workflow-mcp-server');
  });

  it('lists registered MCP tools (audit_repo_readme, get_github_repos, query_dsa_progress)', async () => {
    const res = await app.request('/api/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        Authorization: 'Bearer test-secret-key',
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: 2,
        method: 'tools/list',
        params: {},
      }),
    });

    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).toContain('audit_repo_readme');
    expect(text).toContain('get_github_repos');
    expect(text).toContain('query_dsa_progress');
  });
});