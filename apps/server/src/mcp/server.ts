import { McpServer } from '@modelcontextprotocol/server';
import { EspalierClient, type ActingUser, type McpScope } from './client';
import { catalogServer, parseToolsets, type ToolsetSelection } from './catalog';
import { registerQueryTools } from './tools/query';
import { registerDeploymentTools } from './tools/deployments';
import { registerConfigurationTools } from './tools/configuration';
import { registerResourceTools } from './tools/resources';
import { registerNotificationTools } from './tools/notifications';
import { registerJobTools } from './tools/jobs';
import { registerEnvironmentTools } from './tools/environments';
import { registerDangerousTools } from './tools/dangerous';
import { registerDatabaseRecoveryTools } from './tools/database-recovery';
import { registerRolloutTools } from './tools/rollout';
import { registerObservabilityTools } from './tools/observability';
import { registerComposeTools } from './tools/compose';
import { registerDocResources } from './tools/docs';
import { createCompactMcpServer } from './compact/compact-server';
import { registerGraftMcpTools } from '../grafts/mcp';

export type McpMode = 'normal' | 'compact';

export interface EspalierMcpOptions {
  token?: string;
  actingUser?: ActingUser;
  scope?: McpScope;
  toolsets?: string | ToolsetSelection | null;
  mode?: McpMode;
  hiddenGrafts?: ReadonlySet<string>;
}

export function espalierClientFor(options: EspalierMcpOptions = {}): EspalierClient {
  return options.token || options.actingUser
    ? new EspalierClient(
        process.env.ESPALIER_API_URL,
        options.token,
        options.actingUser,
        options.scope ?? options.actingUser?.scope
      )
    : new EspalierClient();
}

export function createEspalierMcpServer(options: EspalierMcpOptions = {}) {
  const client = espalierClientFor(options);
  const scope = options.scope ?? options.actingUser?.scope ?? 'exec';
  if (options.mode === 'compact') return createCompactMcpServer(client, scope);

  const server = new McpServer(
    {
      name: 'espalier',
      version: '1.0.0'
    },
    { capabilities: { tools: {}, resources: {} } }
  );

  const requested = options.toolsets;
  const selection: ToolsetSelection =
    typeof requested === 'string' || requested == null
      ? parseToolsets(typeof requested === 'string' ? requested : process.env.ESPALIER_MCP_TOOLSETS)
      : requested;
  const tools = catalogServer(server, { selection, scope });

  registerQueryTools(tools, client);
  registerDeploymentTools(tools, client);
  registerRolloutTools(tools, client);
  registerObservabilityTools(tools, client);
  registerComposeTools(tools, client);
  registerConfigurationTools(tools, client);
  registerResourceTools(tools, client);
  registerDatabaseRecoveryTools(tools, client);
  registerNotificationTools(tools, client);
  registerJobTools(tools, client);
  registerEnvironmentTools(tools, client);
  registerDangerousTools(tools, client);
  registerDocResources(server);

  registerGraftMcpTools(
    server,
    client,
    (graftId) =>
      !options.hiddenGrafts?.has(graftId) && (selection.allGrafts || selection.grafts.has(graftId)),
    scope
  );

  return server;
}
