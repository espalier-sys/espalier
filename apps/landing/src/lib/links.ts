const docsBase = import.meta.env.PUBLIC_DOCS_URL || 'https://docs.espalier.systems';

export const links = {
	install: `${docsBase}/start/install/`,
	docs: docsBase,
	mcp: `${docsBase}/mcp/`,
	cli: `${docsBase}/reference/cli/`,
	status: 'https://status.espalier.systems',
	github: 'https://github.com/espalier-sys/espalier',
	readme: 'https://github.com/espalier-sys/espalier#readme',
	license: 'https://github.com/espalier-sys/espalier/blob/main/LICENSE',
	credits: '/credits',
	compare: '/compare',
	selfHostedPaas: '/self-hosted-paas',
	templates: '/templates',
	submitTemplate: 'https://github.com/espalier-sys/espalier/tree/main/registry',
	templateReference: `${docsBase}/run/templates/`,
	extensions: '/extensions',
	graftsOverview: `${docsBase}/grafts/overview/`,
	graftsInstall: `${docsBase}/grafts/install/`,
	graftsBuild: `${docsBase}/grafts/build/quickstart/`,
	notices: '/third-party-notices.txt',
	changelog: 'https://github.com/espalier-sys/espalier/blob/main/CHANGELOG.md',
	security: `${docsBase}/operate/security/`,
	telemetry: `${docsBase}/operate/telemetry/`,
	issues: 'https://github.com/espalier-sys/espalier/issues/new',
	conduct: 'https://github.com/espalier-sys/espalier/blob/main/CODE_OF_CONDUCT.md',
	upstream: 'https://github.com/espalier-sys/espalier'
};

export const installPrompt = `Install Espalier on my server following ${docsBase}/start/install.md. Ask me before anything that is not reversible.`;

export const installScript =
	'curl -fsSL https://assets.espalier.systems/install.sh -o espalier-install.sh && sudo bash espalier-install.sh';
