# Espalier development baseline

Snapshot: `2a08fc5b` on 2026-12-19. This baseline describes what exists in the Espalier
repository before branding, Web redesign, shared iPhone API work, and the SwiftUI client begin.

## Repository baseline

- `origin` is `https://github.com/espalier-sys/espalier`.
- `upstream` is `https://github.com/hackclub/orchard`.
- Espalier starts from Orchard commit `4afe81c9faafd5a3033f5f4cd18a202bc822c970`.
- The new repository has one root commit and no inherited Orchard history.
- The workspace uses pnpm 11.11.0 and Node.js 24.24.0, matching `.nvmrc`.
- The checked-in OpenAPI contract contains 597 paths and 761 HTTP operations.
- The Web app currently contains 78 SvelteKit pages.
- The authentication snapshots cover 764 route and method combinations. Explicit API scope overrides cover 93 combinations.

## Current environment

| Capability         | State                                                        | Consequence                                                                                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Web mock           | Installed and verified                                       | `pnpm --filter frontend dev:mock --host 127.0.0.1 --port 3100` served `/`, `/ysws`, `/ysws/settings`, `/ysws/projects/hackclub-site`, `/dev/ui`, and `/admin`. Port 3000 was occupied by VS Code Live Preview, so 3100 was used. |
| Postgres and Redis | No local `.env` and no running containers                    | Database-backed and server boot flows need isolated services.                                                                                                                                                                    |
| Kubernetes         | No local kubeconfig, kubectl, k3d, or Helm                   | Deploy, domain, logs, metrics, jobs, database, and rollback acceptance cannot be claimed yet.                                                                                                                                    |
| Go                 | Toolchain absent                                             | Go CLI, gateway, registry, proxy, and policy tests cannot run yet.                                                                                                                                                               |
| Local machine      | 8 GiB memory and approximately 13 GiB free disk              | A full Orchard k3d stack is too heavy for routine local work.                                                                                                                                                                    |
| Temporary VPS      | 2 GiB memory, 16 GiB disk, existing Gogs and tunnel services | The host is not suitable for an isolated full Orchard cluster and was left unchanged.                                                                                                                                            |

The repository's `scripts/quickstart.sh` remains the reference path for a disposable k3d
instance. Run it only on a machine with enough memory, disk, Docker, k3d, kubectl, and Helm.
Database-backed tests must use `TEST_DATABASE_URL` with the throwaway Postgres described in
`apps/server/test/README.md`. Never use a production database or kubeconfig.

## Access model

Organization roles are `owner`, `admin`, `member`, and `guest`. Owners and admins can manage
organization settings and see every project. A plain member sees projects where they have a
project role. Project roles are `admin`, `member`, and `viewer`.

| Access label | Meaning                                                                                                                        |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| View         | `requireProjectView`: organization admins and owners, plus project admins, members, and viewers.                               |
| Edit         | `requireProjectEdit`: organization admins and owners, plus project admins and members.                                         |
| Manage       | `requireProjectManageMembers` or `requireProjectDelete`: organization admins and owners, plus project admins where applicable. |
| Org admin    | `requireOrgAdmin` or `requireOrgOwner`, depending on the operation.                                                            |
| Superadmin   | The `/admin` instance-control plane.                                                                                           |
| API default  | A GET token needs `read`. A mutation needs `deploy`. Sensitive shell and file operations may require `exec`.                   |

No-access responses use 404 so identifiers from another tenant look unknown. Browser sessions,
API tokens, organization-scoped SSO, MCP grants, and project-scoped tokens all feed the same
service-level authorization checks.

## Feature matrix

Status values are deliberately narrow. `Contract` means the Web and API entry points were found
by source inspection. `Pure test` means a test can run without a cluster or database. `Cluster`
means acceptance needs a real Kubernetes instance. `Covered` is reserved for a flow exercised
through a real entry point and its expected persistence, authorization, and failure behavior.

| Area                   | User flow                                    | Web entry                                             | API evidence                                              | Minimum access            | iPhone batch | Current status    | Required acceptance                                                           |
| ---------------------- | -------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------- | ------------------------- | ------------ | ----------------- | ----------------------------------------------------------------------------- |
| Organization           | List and enter organizations                 | `/[orgSlug]`                                          | `/organizations`                                          | Org member                | A            | Contract          | List, switch, and hide an unrelated org as a lower role.                      |
| Organization           | Create and update settings                   | `/[orgSlug]/settings`                                 | `/organizations`                                          | Org admin                 | B            | Contract          | Owner and admin update settings; member is refused.                           |
| Organization           | Invite and manage members                    | `/[orgSlug]/settings`                                 | `/organizations`, `/invitations`                          | Org admin                 | B            | Contract          | Invite, accept, role change, remove, and SSO enforcement cases.               |
| Project                | List and open projects                       | `/[orgSlug]/projects`                                 | `/projects`                                               | View                      | A            | Contract          | Org admin sees all, plain member sees explicit projects only.                 |
| Project                | Create, edit, transfer, and delete           | `/[orgSlug]/projects/new`                             | `/projects`                                               | Edit or Manage            | A            | Contract          | Ownership transfer and project-admin delete boundaries.                       |
| Environment            | Create, edit, default, and delete            | project page                                          | `/projects/{id}/environments`                             | Edit                      | A            | Contract          | Default switching and refusal while resources remain.                         |
| Deploy                 | Deploy from Git                              | `/[orgSlug]/deployments/new`                          | `/projects/{id}/deployments/from-github`                  | Edit                      | A            | Contract, Cluster | Successful build, pushed image, live URL, and build records.                  |
| Deploy                 | Deploy an image                              | project and deployment new pages                      | `/projects/{id}/deployments`                              | Edit                      | A            | Contract, Cluster | Pull, rollout, readiness, and URL returned by the server.                     |
| Deploy                 | View deployment state                        | `/[orgSlug]/deployments/[id]`                         | `/deployments/{id}`                                       | View                      | A            | Contract, Cluster | Healthy, pending, unknown, failed, and deleted-source states remain distinct. |
| Deploy                 | Build and runtime logs                       | deployment page                                       | `/build-runs/{runId}/logs`, `/pods`                       | View, exec for files      | A            | Contract, Cluster | Failed build, crashed pod, reconnect, redaction, and log copy.                |
| Deploy                 | Restart, stop, start, or scale               | deployment page                                       | `/deployments/{id}/restart` and related operations        | Edit                      | A            | Contract, Cluster | Confirmation, audited result, and state observed from the mirror.             |
| Deploy                 | Roll back an application                     | deployment page                                       | `/deployments/{id}/rollback`                              | Edit                      | A            | Contract, Cluster | Select prior image, roll back, verify version and health, preserve audit.     |
| Deploy                 | Auto-deploy and image updates                | deployment settings                                   | `/deployments/{id}/auto-deploy`                           | Edit                      | A            | Contract, Cluster | Enable, disable, retry, and prevent duplicate queued applies.                 |
| Domain                 | Add, update, and remove ingress              | deployment network page                               | `/projects/{id}/ingresses`, `/deployments/{id}/ingresses` | Edit                      | A            | Contract, Cluster | DNS pending, TLS pending, ready, server-computed URL, and removal.            |
| Config                 | Shared and deployment variables              | environment/build settings                            | `/environments/{id}/shared-vars`, `/deployments/{id}/env` | Edit                      | A            | Contract, Cluster | Secret values remain write-only and redeploy reflects resolved values.        |
| Resources              | CPU, memory, replicas, ports, and services   | deployment settings                                   | `/deployments/{id}`, `/services`                          | Edit                      | A            | Contract, Cluster | Validation, rollout state, and public-port reservation.                       |
| Observe                | Metrics, alerts, anomalies, diagnosis        | deployment overview                                   | `/observe`, `/deployments/{id}/anomalies`                 | View                      | A            | Contract, Cluster | Real samples, true zero, missing data, alert firing and recovery.             |
| Database               | Create and configure Postgres                | `/[orgSlug]/databases/[id]`                           | `/projects/{id}/databases`, `/databases/{id}`             | Edit                      | B            | Contract, Cluster | Ready database, connection availability, resize, and delete protection.       |
| Database               | Backups, checkpoints, restore, fork          | database detail                                       | `/databases/{id}/checkpoints`, `/recovery`, `/fork`       | Edit                      | B            | Contract, Cluster | Isolated restore and evidence for failed and completed operations.            |
| Database               | Shell, users, pooler, upgrades               | database detail                                       | `/databases/{id}/users`, `/pooler`, `/upgrade`, `/shell`  | Edit, exec for shell      | B            | Contract, Cluster | Permission refusal, operation tracking, and audit.                            |
| Jobs                   | Create, edit, run, and cancel jobs           | `/[orgSlug]/jobs`, `/[orgSlug]/jobs/[id]`             | `/projects/{id}/jobs`, `/jobs/{id}`                       | Edit                      | B            | Contract, Cluster | Manual run, cron run, failed step logs, and cancellation.                     |
| Storage                | Volumes and mounts                           | deployment storage page                               | `/deployments/{id}/volumes`                               | Edit                      | B            | Contract, Cluster | Mount validation, retention, resize, and blocked unsafe change.               |
| Templates              | Browse and deploy templates                  | project templates pages                               | `/templates`, `/projects/{id}/template-instances`         | View or Edit              | B            | Contract, Cluster | Template install, partial failure, and resulting app or database.             |
| Compose                | Deploy and redeploy a compose stack          | compose stack pages                                   | `/projects/{id}/compose-stacks`                           | Edit                      | C            | Contract, Cluster | Successful stack rollout, logs, and redeploy.                                 |
| Team                   | Project membership and roles                 | project settings                                      | `/projects/{id}/members`                                  | Manage                    | B            | Contract          | Admin, member, viewer, and cross-project refusal.                             |
| Audit                  | Organization and instance audit              | `/[orgSlug]/settings/audit-logs`, `/admin/audit-logs` | `/audit-logs`                                             | Org admin or superadmin   | B            | Contract          | Actor, target, project, result, filter, and pagination.                       |
| Notifications          | Destinations, rules, delivery history        | `/[orgSlug]/settings`                                 | notification organization routes                          | Org admin                 | B            | Contract          | Test delivery, signed webhook, replay window, and disabled recipient.         |
| Personal notifications | User preferences and inbox                   | `/user/settings`                                      | `/notification-settings`                                  | Authenticated             | B            | Contract          | Category disable, mute, read state, and delivery ownership.                   |
| Live events            | Organization event stream                    | dashboard surfaces                                    | `/events/orgs/{orgId}`                                    | Org member with org scope | A            | Contract          | Reconnect replay, org restriction, project id, and duplicate suppression.     |
| API tokens and MCP     | Create scoped credentials and authorize MCP  | `/user/api-tokens`, `/mcp/authorize`                  | `/token`, MCP OAuth routes                                | Authenticated             | B            | Contract          | Scope reduction, revocation, PKCE, and cross-org refusal.                     |
| Instance admin         | Users, settings, quotas, usage               | `/admin`                                              | `/admin`                                                  | Superadmin                | C            | Contract          | Admin-only access and safe non-secret responses.                              |
| Clusters and nodes     | Multiple clusters, node pools, health        | `/admin/clusters`, `/admin/nodes`                     | `/admin/clusters`, `/admin/nodes`                         | Superadmin                | C            | Contract, Cluster | Member connection, mismatch, unreachable, and scoped tenant operations.       |
| Networking             | Ingress controller, tunnel, DNS              | `/admin/networking`                                   | `/admin/networking`                                       | Superadmin                | C            | Contract, Cluster | Adapter detection, DNS readiness, and tunnel route creation.                  |
| Grafts                 | Browse and administer first-party extensions | `/admin/grafts`, graft pages                          | graft doors and `/admin/grafts`                           | Role depends on graft     | C            | Contract          | Stable door negotiation, admin visibility, and tenant isolation.              |
| Status pages           | Public status display                        | `/status/[slug]`                                      | `/status`                                                 | Public                    | C            | Contract          | Public data exposure and outage history.                                      |
| CLI                    | Deployments, databases, jobs, events, audit  | CLI package                                           | shared OpenAPI operations                                 | API token scope           | A to C       | Contract          | CLI authentication and parity for the flows already exposed.                  |

## Verification results

The following checks were run on 2026-12-19.

| Command                                                                    | Result | Notes                                                                                                                                                                               |
| -------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile --registry=https://registry.npmmirror.com` | Pass   | The public npm registry stalled. The mirror completed the install.                                                                                                                  |
| `pnpm lint`                                                                | Pass   | oxlint reports existing `no-console` warnings. The design guardrail passes and reports improved counts.                                                                             |
| `pnpm --filter frontend test`                                              | Pass   | 367 tests passed.                                                                                                                                                                   |
| `pnpm --filter frontend dev:mock --host 127.0.0.1 --port 3100`             | Pass   | Mock sign-in as `alfd`. More than 300 KB of server-rendered HTML was returned for the organization settings route.                                                                  |
| `pnpm --filter server prisma:generate`                                     | Pass   | Prisma Client generated after the first auth-coverage attempt exposed a stale client.                                                                                               |
| `pnpm --filter @grafts/greenhouse prebuild`                                | Pass   | The graft Prisma client was required for auth coverage to load all controllers.                                                                                                     |
| `pnpm --filter server test:auth-coverage`                                  | Pass   | Every endpoint matches the auth snapshot.                                                                                                                                           |
| `pnpm --filter server test:isolation:matrix`                               | Pass   | The route inventory matches the auth snapshot and every route has an isolation decision.                                                                                            |
| `pnpm --filter server test:grafts`                                         | Pass   | 27 graft tests passed.                                                                                                                                                              |
| `pnpm --filter server test:db-guard`                                       | Pass   | 4 database guard tests passed.                                                                                                                                                      |
| `pnpm --filter server test`                                                | Fail   | The broad suite reaches the pod file script tests. On this macOS host, those tests return shell exit code 3 where the fixture expects 10 and listing entries have unexpected sizes. |
| `pnpm --filter @grafts/greenhouse test`                                    | Fail   | The sandbox repo path cases return shell status 5 where the fixture expects 0 or report the wrong directory depth.                                                                  |

## Acceptance order

1. Keep the Web mock and pure frontend tests green.
2. Keep auth coverage, graft API, database guard, and isolation matrix tests green.
3. Resolve the shell-dependent pod-files and Greenhouse repository path failures on macOS or reproduce them in Linux CI.
4. On a disposable Postgres, apply Prisma migrations and run database-backed tests listed in `apps/server/test/README.md`.
5. On a disposable Kubernetes cluster, create organizations A and B, deploy an image and a Git application, bind test domains, inspect logs, restart, roll back, and verify audit and isolation.
6. Add iPhone fixture and contract work only after the shared Web and API flow is stable.

## Unresolved baseline work

- Determine whether the macOS shell-dependent pod-files and Greenhouse repository path failures are environmental or real on Linux.
- Provide a disposable test cluster for the deployment, domain, log, metric, database, job, and rollback acceptance.
- Build a reusable server fixture data set with two organizations and minimum-role users.
- Confirm the production UI language before redesigning copy.
