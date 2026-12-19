import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createEspalierMcpServer } from './server';

const mode = process.env.ESPALIER_MCP_MODE === 'compact' ? 'compact' : 'normal';

serveStdio(() =>
  createEspalierMcpServer({ mode, toolsets: process.env.ESPALIER_MCP_TOOLSETS ?? null })
);
console.error(`Espalier MCP Server running on stdio (${mode})`);
