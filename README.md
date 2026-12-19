<img src=".github/assets/banner.png" alt="Espalier: your sites, your cluster, your terms" width="100%">

<h1 align="center">Espalier</h1>

<p align="center">Deploy and operate sites on infrastructure you own.</p>

<p align="center">
  <a href="https://github.com/espalier-sys/espalier/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/espalier-sys/espalier/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://docs.espalier.systems"><img alt="Docs" src="https://img.shields.io/badge/docs-docs.espalier.systems-1b1d22"></a>
  <a href="LICENSE"><img alt="AGPL-3.0" src="https://img.shields.io/badge/license-AGPL--3.0-1f6f78"></a>
</p>

Espalier is an open-source, self-hosted platform for deploying and operating sites you control. It turns Kubernetes into a practical deployment target with managed Postgres, HTTPS, logs, metrics, jobs, rollbacks and a shared API for the Web console, CLI, automation and a planned iPhone client.

## What you get

- Deploy from GitHub, GitLab, Gitea, a local directory or an OCI image.
- Run applications on Kubernetes with rolling releases, health checks, scaling and resource limits.
- Connect domains and TLS without hand-writing ingress manifests.
- Manage Postgres with backups, point-in-time recovery, replicas, connection pooling and restore tests.
- Inspect build and runtime logs, metrics, anomalies and deploy results from one place.
- Automate the same operations through the REST API, OpenAPI contract, CLI and MCP.
- Control access with organizations, projects, roles, SSO, SCIM, API scopes and audit logs.
- Extend the product with versioned grafts that add pages, routes, database tables and MCP tools.

The iPhone client is planned as a full management surface for project health, deployment progress, logs, notifications and safe recovery actions.

## Project status

Espalier is preparing its first branded release. The source, Web console, CLI, API and documentation are functional, but the public image, chart, installer and hosted documentation endpoints must be published and verified before a fresh install is treated as production-ready.

Until then, use the development environment or the upstream Orchard release path for evaluation.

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

Kubernetes remains the source of truth. Request paths read the mirrored state in Postgres, while writes use the existing services and reliable apply queue. Read [DEVELOPERS.md](DEVELOPERS.md) before changing the engine, cluster access or isolation boundaries.

## Security

Deployments share a node kernel unless an operator installs and enables gVisor or Kata. A default installation is not safe for hostile tenants. Read [SECURITY.md](SECURITY.md) and the [security documentation](https://docs.espalier.systems/operate/security/) before accepting untrusted workloads.

Report vulnerabilities privately through the repository's Security tab or [me@cret.uk](mailto:me@cret.uk).

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Commits follow Conventional Commits and the repository's generated-file workflow. Use [GitHub Issues](https://github.com/espalier-sys/espalier/issues) for bugs and feature requests.

## Brand and licensing

Code is licensed under [AGPL-3.0](LICENSE). Espalier retains the upstream Orchard copyright and license notices. The Espalier name, wordmark and logo are covered separately by [TRADEMARK.md](TRADEMARK.md).

Espalier is an independent fork and is not affiliated with or endorsed by Hack Club.

## Upstream

```text
origin    https://github.com/espalier-sys/espalier
upstream  https://github.com/hackclub/orchard
```
