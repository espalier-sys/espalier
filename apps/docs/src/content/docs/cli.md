---
title: Use the CLI
description: Install the Espalier CLI, sign in to an instance, set a default project, and script commands with JSON output.
---

The `espalier` command-line interface (CLI) calls the same API as the dashboard. Use it to deploy apps, read logs, and manage databases from a terminal, a script, or a CI job. Output is a table in a terminal and JSON when piped, and exit codes are stable, so scripts can rely on both.

This page covers installing the CLI, signing in, and choosing what a command acts on. For every command and flag, refer to the [CLI reference](/reference/cli/). To run commands on the machine that hosts Espalier, use [host commands](/operate/host-commands/) instead.

## Install the CLI

To install with Homebrew, run the following command:

```bash
brew install --cask leafdtk/tap/espalier-cli
```

The cask is named `espalier-cli`. The installed command is `espalier`.

To install without Homebrew, run the following install script:

```bash
curl -fsSL https://raw.githubusercontent.com/LeafdTK/espalier-releases/main/install.sh | sh
```

To confirm the installation, run the following command:

```bash
espalier version
```

## Sign in

To sign in to an instance, run the following command:

```bash
espalier auth login --api-url https://espalier.example.com
```

The command opens a browser. After you approve the request, the CLI stores a token in `~/.espalier/config.json`.

The CLI has no default instance. If no instance is set up and you run `espalier auth login` without `--api-url`, the CLI asks for the URL of your instance. The CLI checks that the URL is an Espalier instance, adds a context for it, and continues to sign-in. The first command that needs an instance does the same.

After the first sign-in, `espalier auth login` signs in to the current context. To add another instance, pass `--api-url`.

Without a terminal or in CI, the CLI never asks. If no instance is set up, the command stops with an error. Pass `--api-url` to `espalier auth login` or set `ESPALIER_API_URL`.

## Work with several instances

Each instance you sign in to becomes a context: its URL, your token for it, and the default organization, project and environment you set with `espalier use`. Signing in to another instance adds a context and switches to it.

```bash
espalier auth login --api-url https://staging.example.com --name staging
espalier context list
espalier context use          # pick from a list
espalier context use staging
```

To run a single command against another instance, pass `--context <name>` or set `ESPALIER_CONTEXT`. To rename a context, run `espalier context rename`. To forget a context and its token, run `espalier context remove`.

To sign in on a machine with no browser, add `--no-browser`. The CLI prints a URL and the local port that it listens on. Forward that port to your own machine with `ssh -L` before you open the URL. Without a terminal, the CLI cannot ask which instance to use, so also pass `--api-url` or set `ESPALIER_API_URL`.

To authenticate a script, set the instance URL and a token in the environment. A token in the environment overrides a stored token.

```bash
export ESPALIER_API_URL=https://espalier.example.com
export ESPALIER_API_TOKEN=<API_TOKEN>
```

To create a token, refer to [Manage API tokens](/account/tokens/).

## Choose an organization and project

Most commands act on an organization, a project, or an environment. Espalier uses the first value it finds, in the following order:

1. The `--org`, `--project`, and `--env` flags.
2. The `ESPALIER_ORG`, `ESPALIER_PROJECT`, and `ESPALIER_ENV` environment variables.
3. The saved context from `espalier use`.

To save a context, run the following commands:

```bash
espalier use org my-org
espalier use project my-app
espalier context show
```

To link a directory to a project, run `espalier link --project my-app` in that directory. The command writes `.espalier/project.json`. Commands that you run from that directory then use the project.

## Common commands

| Task                                                                                    | Command                               |
| --------------------------------------------------------------------------------------- | ------------------------------------- |
| List apps                                                                               | `espalier deploy list`                |
| [Scale an app](/deploy/scaling/#change-replicas)                                        | `espalier deploy scale <ID> 3`        |
| [Read or follow logs](/run/logs/)                                                       | `espalier logs <ID> -f`               |
| [Build and deploy the current directory](/deploy/deploy-from-terminal/)                 | `espalier up`                         |
| [Write variables to `.env.espalier`](/run/environments/#pull-variables-to-a-local-file) | `espalier env pull`                   |
| List databases                                                                          | `espalier db list`                    |
| [Run a job](/run/jobs/)                                                                 | `espalier job run <ID>`               |
| [Roll back an app](/deploy/rollbacks/)                                                  | `espalier deploy rollback <ID> --yes` |

## Use the CLI in scripts

The CLI writes JSON to stdout when stdout is not a terminal. To request JSON in a terminal, add `-o json`. Status and warnings go to stderr.

```bash
espalier deploy list -o json | jq -r '.[].name'
```

Destructive commands ask for confirmation in a terminal. Without a terminal, they fail with exit code `2` unless you pass `--yes`.

To block until a deploy finishes, add `--wait`:

```bash
espalier deploy rebuild <ID> --wait --timeout 15m
```

To list every command and flag as JSON, run the following command:

```bash
espalier commands -o json
```

### Exit codes

| Code  | Meaning                                                                                               |
| ----- | ----------------------------------------------------------------------------------------------------- |
| `0`   | Success                                                                                               |
| `1`   | General or network error, or no token configured                                                      |
| `2`   | Usage error, or a refused confirmation                                                                |
| `3`   | Authentication rejected (HTTP 401)                                                                    |
| `4`   | Not found (HTTP 404)                                                                                  |
| `5`   | Request rejected (other HTTP 4xx, including a missing scope)                                          |
| `6`   | Rate limited (HTTP 429)                                                                               |
| `7`   | Server error (HTTP 5xx)                                                                               |
| `8`   | The request deadline passed, or `--wait` reached `--timeout`                                          |
| `9`   | The build failed during a wait                                                                        |
| `10`  | Pods are crash-looping or the rollout is unhealthy, or `espalier db diagnose` found the database down |
| `11`  | `espalier doctor` found at least one failing check                                                    |
| `130` | Interrupted                                                                                           |

## Related resources

- [Code mode for agents](/agents-code-mode/) - Let a coding agent drive Espalier through the CLI instead of MCP.
- [Use the terminal dashboard](/run/terminal-dashboard/) - Read logs, deploy, scale, and manage databases from an interactive dashboard in your terminal.
- [`espalier auth` reference](/reference/cli/#auth) - Every sign-in, session, and token command.
