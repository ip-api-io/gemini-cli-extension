import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';

// A public connectivity check. No account key, lookup target or customer data.
const manifest = JSON.parse(await readFile(new URL('../gemini-extension.json', import.meta.url), 'utf8'));
const endpoint = process.argv[2] || manifest.mcpServers['ip-api-io'].httpUrl;
const url = new URL(endpoint);
assert.ok(url.protocol === 'https:' ||
  (url.protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)),
  'Use HTTPS, or a loopback HTTP endpoint for local development');
const client = new Client({ name: 'ip-api-gemini-extension-check', version: '1.0.0' });
const timer = setTimeout(() => {
  console.error('Public MCP connectivity check exceeded 35 seconds.');
  process.exit(1);
}, 35_000);
timer.unref();

try {
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint)));
  const { tools } = await client.listTools();
  const statusTool = tools.find(tool => tool.name === 'api_status');
  assert.ok(statusTool, 'The public api_status tool must be advertised');
  assert.ok(!statusTool.inputSchema.required?.includes('api_key'), 'Status must remain callable without an account key');
  const result = await client.callTool({ name: 'api_status', arguments: {} });
  assert.notEqual(result.isError, true, 'The public status tool reported an error');
  console.log(`Connected to ${endpoint}`);
  console.log(`Discovered ${tools.length} tools; public api_status succeeded.`);
  console.log('No customer lookup or account key was used.');
} finally {
  clearTimeout(timer);
  await client.close();
}
