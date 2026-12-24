<img src=".github/assets/banner.png" alt="Espalier: your sites, your cluster, your terms" width="100%">

<h1 align="center">Espalier</h1>

<p align="center">One control plane for cloud platforms and infrastructure you own.</p>

<p align="center">
  <a href="https://github.com/espalier-sys/espalier/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/espalier-sys/espalier/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://espalier.cret.uk/docs"><img alt="Docs" src="https://img.shields.io/badge/docs-espalier.cret.uk/docs-1b1d22"></a>
  <a href="LICENSE"><img alt="AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-1f6f78"></a>
</p>

Espalier is evolving into a self-hostable control plane for cloud services and infrastructure people own. Its direction is to bring provider resources, deployments, health, logs, metrics, domains, alerts and controlled operations into one resource model and one API, with Web, CLI, MCP and eventually an iPhone client as interfaces.

## Current implementation

The existing product is still centered on a Kubernetes-backed app platform. It includes Git/image deployments, managed Postgres, jobs, domains, logs, metrics, organization/project access controls, audit, REST/OpenAPI, CLI and MCP. Cloudflare and Vercel integrations currently cover specific edge/domain-protection workflows; they are not yet general resource-sync providers.

General Vercel/Railway/Cloudflare account inventory and sync, arbitrary server/NAS/VM node management, and a native iPhone app are not complete capabilities yet. The CLI has a broad current-API command surface, but its end-to-end user workflows are being audited separately.

## Product direction

- Connect external providers and self-owned nodes through explicit adapters.
- Normalize resource identity and status while retaining each provider's source of truth, capabilities, freshness and errors.
- Synchronize through polling, webhooks or events with caching, rate-limit handling and history.
- Provide role-checked, audited deployment and recovery actions; require confirmation for high-risk changes.
- Add read-only AI diagnosis first, and gate any AI-triggered write behind permission, approval and audit.

The public code in this repository is currently licensed under AGPL-3.0; see [LICENSE](LICENSE) and [TRADEMARK.md](TRADEMARK.md) for applicable notices. Future repository boundaries and distribution plans are not part of this transition step.

## Development

Requirements are Node.js 24, pnpm 11, Go 1.26 and Docker for database-backed services.

```sh
pnpm install --frozen-lockfile
pnpm dev:mock
```

The mock Web app runs at `http://localhost:3000` and needs no backend. The full development stack runs through the gateway at `http://localhost:4000`.

```sh
docker compose -f docker-compose.dev.yml up -d
cp .env.example apps/server/.env
pnpm --filter server prisma:generate
pnpm --filter server prisma:migrate
pnpm dev
```

Core checks:

```sh
pnpm lint
pnpm format:check
pnpm --filter frontend test
pnpm --filter @espalier/contracts test
pnpm --filter server test:auth-coverage
pnpm --filter server test:isolation:matrix
go test -C apps/cli ./...
go test -C apps/server/espalierctl ./...
```

Database-backed tests require a disposable `TEST_DATABASE_URL`. Never point tests or a local server at a production database or kubeconfig.

## Architecture

- `apps/frontend`: SvelteKit Web console.
- `apps/server`: NestJS API, Prisma models and Kubernetes orchestration.
- `apps/server/espalierctl`: host-side installation and recovery commands.
- `apps/cli`: Go CLI and OpenTofu provider.
- `apps/landing`: marketing site.
- `apps/docs`: Astro Starlight documentation.
- `apps/registry`, `apps/gateway`, `apps/r2-proxy`, `apps/fc-builder`: platform services.
- `packages`: shared contracts, health copy and graft SDKs.
- `grafts`: first-party extensions.
- `infra`: Helm charts, Kubernetes resources and machine images.
- `install`: one-command installer.
- `brand`: Espalier SVG and GitHub avatar assets.
- `prompt`: staged implementation and release prompts.

The current Kubernetes implementation treats the cluster as the source of truth and mirrors state into Postgres. That remains an important current provider boundary; the new provider-neutral model must not weaken its isolation or its existing write/retry guarantees. Read [DEVELOPERS.md](DEVELOPERS.md) before changing the engine, cluster access or isolation boundaries.

## Security

Deployments share a node kernel unless an operator installs and enables gVisor or Kata. A default installation is not safe for hostile tenants. Read [SECURITY.md](SECURITY.md) and the [security documentation](https://espalier.cret.uk/docs/operate/security/) before accepting untrusted workloads.

Report vulnerabilities privately through the repository's Security tab or [me@cret.uk](mailto:me@cret.uk).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Commits follow Conventional Commits and the repository's generated-file workflow. Use [GitHub Issues](https://github.com/espalier-sys/espalier/issues) for bugs and feature requests.

## Brand and licensing

Code is licensed under [AGPL-3.0](LICENSE). This repository retains required upstream Orchard copyright and license notices; those notices are legal attribution, not the current product identity. The Espalier name, wordmark and logo are covered separately by [TRADEMARK.md](TRADEMARK.md).

Espalier is an independent fork and is not affiliated with or endorsed by Hack Club.
