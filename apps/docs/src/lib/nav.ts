import type { IconName } from './icons';

export const SITE_URL = 'https://docs.espalier.systems';
export const REPO_URL = 'https://github.com/espalier-sys/espalier';
export const MCP_URL = 'https://mcp.your-espalier-domain';

export const DOCS_PROMPT =
  'Read the Espalier docs at https://docs.espalier.systems/llms.txt and use them to help me. Fetch the pages you need before you answer, and link the pages you used.';

export const INSTALL_PROMPT =
  'Install Espalier on my server following https://docs.espalier.systems/start/install.md. Ask me before anything that is not reversible.';

export const SETUP_PROMPT =
  'Connect to my Espalier instance over MCP. Follow https://docs.espalier.systems/agent-setup.md. Ask me for my Espalier domain first.';

export const groupIcons: Record<string, IconName> = {
  Deploy: 'rocket',
  Configure: 'sliders',
  Networking: 'globe',
  Releases: 'history',
  Jobs: 'clock',
  Monitoring: 'activity',
  'Create and connect': 'database',
  'Backups and availability': 'shield',
  Maintain: 'refresh',
  Start: 'sprout',
  'Work in a session': 'terminal',
  'Ship and collaborate': 'git-branch',
  Help: 'book',
  'Use grafts': 'plug',
  'Build a graft': 'code',
  'Graft reference': 'list',
  'Your account': 'user',
  Organizations: 'users',
  'Sign-in and compliance': 'key',
  'Set up': 'rocket',
  Settings: 'sliders',
  People: 'users',
  Cluster: 'server',
  Security: 'shield',
  'Data and logs': 'hard-drive',
  'API reference': 'code'
};

export const footerColumns = [
  {
    title: 'Get started',
    links: [
      { label: 'What is Espalier', href: '/start/what-is-espalier/' },
      { label: 'Install', href: '/start/install/' },
      { label: 'First deploy', href: '/start/first-deploy/' },
      { label: 'Concepts', href: '/start/concepts/' }
    ]
  },
  {
    title: 'Tools',
    links: [
      { label: 'CLI', href: '/cli/' },
      { label: 'API', href: '/api/' },
      { label: 'MCP', href: '/mcp/' },
      { label: 'Agent setup', href: '/agent-setup/' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { label: 'Directory', href: '/directory/' },
      { label: 'Troubleshooting', href: '/operate/troubleshooting/' },
      { label: 'llms.txt', href: '/llms.txt' }
    ]
  },
  {
    title: 'Project',
    links: [
      { label: 'espalier.systems', href: 'https://espalier.systems' },
      { label: 'GitHub', href: REPO_URL },
      { label: 'Report an issue', href: `${REPO_URL}/issues/new` },
      { label: 'Licenses', href: '/operate/licenses/' }
    ]
  }
];

export function normalizePath(pathname: string): string {
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function isHome(pathname: string): boolean {
  return normalizePath(pathname) === '/';
}

export function isLanding(pathname: string): boolean {
  const path = normalizePath(pathname);
  return path === '/' || path === '/agent-setup/' || path === '/directory/';
}

export function markdownPath(pathname: string): string {
  const path = normalizePath(pathname);
  if (path === '/') return '/index.md';
  return `${path.slice(0, -1)}.md`;
}
