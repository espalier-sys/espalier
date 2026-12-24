---
title: What is Espalier
description: Espalier is evolving into a self-hostable control plane for cloud platforms and infrastructure you own. The current implementation is a Kubernetes-backed app platform.
sidebar:
  order: 1
---

Espalier's direction is to bring services from cloud providers and infrastructure you own into one self-hostable operations console. The goal is a shared resource model for projects, services, deployments, domains, certificates, databases, secrets, logs, metrics and alerts, with each provider's actual capabilities and source of truth preserved.

The current implementation is still centered on Kubernetes: it can build and run apps, manage Postgres, domains, jobs and observability on a cluster. Existing Cloudflare and Vercel support is limited to specific edge/domain-protection workflows; general provider account inventory and synchronization are not yet available. Arbitrary server/NAS/VM management and a native iPhone app are also future work.

The current server, Web console and operator workflow are self-hosted. The current platform code is licensed under [AGPL-3.0](/operate/licenses/); extension SDK packages have their own licenses. Do not treat planned capabilities as available until the corresponding provider and end-to-end workflow are documented and tested.

## How the current platform works

1. You install Espalier. The installer sets up k3s, Espalier, a container registry, and the operators for databases and certificates. The Helm chart installs Espalier on a cluster that already has them.
2. You connect a repository from GitHub, GitLab, Gitea, or another Git host over HTTPS. You can also deploy a container image, or, when the instance has S3 storage, deploy a folder from your computer with `espalier up`.
3. Espalier builds an image on your cluster. It uses your Dockerfile, or it detects your language and builds the app without one.
4. Espalier runs the app, routes HTTPS traffic to it, and keeps it running. By default, the new version must be ready before Espalier stops the old one. An app with a volume stops first instead.
5. With auto-deploy on, each push to the branch that you choose deploys again. On GitHub, this needs the GitHub App. If a deploy goes wrong, you roll back to an earlier build.

Apps and databases in the current Kubernetes platform run as normal Kubernetes workloads, so they do not depend on the Espalier dashboard or API. If Espalier itself stops, those workloads keep serving traffic, and only new deploys and changes wait until it is back. For the components and how they connect, refer to [Architecture](/operate/architecture/).

## Current users and direction

- Today, developers and teams can use Espalier's Kubernetes-backed app deployment and operations features.
- The longer-term audience includes people who manage multiple cloud accounts alongside servers, NAS devices, VMs and edge nodes.
- Provider coverage is incremental. Check each integration's documentation for what it can discover, observe and change.

## Features

| Feature       | Description                                                                                                    | Refer to                                                |
| ------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Deployments   | Deploy from GitHub, GitLab, Gitea, or another Git host, from a container image, or from a folder.              | [Deploy from GitHub](/deploy/github/)                   |
| Builds        | Build from a Dockerfile, or without one. Builds run on your cluster and stream their logs.                     | [Builds](/deploy/builds/)                               |
| Routing       | Give each app an HTTPS URL, custom domains, and access protection.                                             | [Manage domains and HTTPS](/deploy/domains/)            |
| Databases     | Run Postgres with backups, point-in-time restore, forks, read replicas, and major upgrades.                    | [Create and manage a database](/data/databases/)        |
| Jobs          | Run multi-step jobs on a cron schedule or on demand.                                                           | [Run jobs and pipelines](/run/jobs/)                    |
| Observability | Search logs, read metrics and requests, and open a shell in a running container.                               | [Read logs and open a shell](/run/logs/)                |
| Teams         | Manage organizations, roles, SSO, audit logs, and quotas.                                                      | [Manage organizations and roles](/teams/organizations/) |
| Interfaces    | Use the dashboard, the CLI, the [Model Context Protocol (MCP) server](/mcp/), or [Terraform](/run/terraform/). | [Use the CLI](/cli/)                                    |
| Extensions    | Add pages, API endpoints, and MCP tools with grafts, which are extensions that the operator installs.          | [Grafts](/grafts/overview/)                             |

A graft is an extension that adds features to an Espalier instance without a fork. Espalier publishes its own grafts, such as [Greenhouse](/greenhouse/), which runs coding agents on cloud machines. For the full feature list, refer to [Features](/start/features/). To compare Espalier with other self-hosted platforms, refer to [Compare](https://espalier.cret.uk/compare).

## Choose how to run Espalier

Espalier runs the same way in both setups. What changes is how much of the cluster underneath it you operate.

| Setup                                                               | What you get                                                                                                                                                                  | Use it for                                           |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| [One-command installer](/start/install/#install-on-a-linux-machine) | A single-node k3s cluster on one Linux machine, with `local-path` disks, a zot registry, and an S3 store for backups on the same machine. The installer configures all of it. | A home lab, a side project, a small team, or a trial |
| [Helm chart](/start/install/#install-on-an-existing-cluster)        | Espalier on a cluster that you build and operate. You choose the registry, the storage, the backup store, and the number of nodes.                                            | A production setup                                   |

The installer's limit is its single-node layout, not k3s: that one machine is a single point of failure. For production, Espalier recommends the Helm chart on a multi-node cluster built for it, such as [Talos Linux](https://docs.siderolabs.com/talos), with the bundled components replaced by ones that you operate. For the differences and the components you can replace, refer to [Choose a layout](/operate/production/#choose-a-layout).

Before you go live on either setup, work through [Go to production](/operate/production/).

## Limitations

- Espalier is not fully tenant-isolated by default. Apps cannot reach each other over the network, but they share the host kernel. Before you let people you do not trust deploy code, follow [Requirements for untrusted code](/operate/security/#requirements-for-untrusted-code).
- Espalier uses Kubernetes words where they matter. Pods, replicas, and namespaces appear in the dashboard under those names.
- Managed databases are Postgres only. Other databases, such as MariaDB or MongoDB, run as apps from [templates](/run/templates/).

For the full list, grouped by area, refer to [Known limitations](/start/limitations/).

## Related resources

- [Install](/start/install/) - Run the installer on a Linux machine, or install the Helm chart on your cluster.
- [Deploy your first app](/start/first-deploy/) - Deploy a repository and connect a Postgres database to it.
- [Concepts](/start/concepts/) - Learn how organizations, projects, environments, and apps fit together.
- [FAQ](/start/faq/) - Read short answers about production use, security, and licensing.
