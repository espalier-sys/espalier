# espalier cli

Command-line interface for the Espalier platform. Speaks the same `/apiv1` REST
API as the web UI and the MCP server, so every capability is reachable here.

Output is **pretty in a terminal** and **JSON when piped** (or with
`--output json`), equally useful for humans and AI agents.

## Install

Homebrew (macOS):

```sh
brew tap leafdtk/tap
brew install --cask espalier-cli
```

The cask is `espalier-cli` because homebrew core already owns the name
`espalier` (an unrelated containers GUI); the installed binary is still
`espalier`.

Prebuilt binaries for macOS/Linux/Windows live on the public
[GitHub releases](https://github.com/espalier-sys/espalier/releases) page.
Installer:

```sh
curl -fsSL https://raw.githubusercontent.com/espalier-sys/espalier/main/apps/cli/scripts/install.sh | sh
```

From a clone of the repository, in `apps/cli`:

```sh
go build -o espalier .
```

## Auth

```sh
espalier auth login            # browser flow (default)
espalier auth status
espalier auth logout
```

**Browser flow (default):** opens the Espalier web app, which, using your
existing session, mints a personal `orch_` API token and hands it back to the
CLI over a one-shot `127.0.0.1` callback. A random `state` is checked to prevent
CSRF, and the callback host is always loopback (only the port is dynamic). This
relies on the `/cli/auth` bridge page in the frontend.

Why not MCP OAuth? The MCP provider issues `type:'mcp'` JWTs that the first-party
`/apiv1` guard deliberately rejects (the M-2 invariant). The CLI talks to
`/apiv1` directly, so it needs a real session-or-`orch_` credential, which is
exactly what this flow produces.

**Manual / headless:**

```sh
espalier auth login --token orch_xxx     # paste a token
espalier auth login --with-token         # prompt for one
espalier auth login --no-browser         # print the URL instead of opening it
ESPALIER_API_URL=https://espalier.example.com ESPALIER_API_TOKEN=orch_xxx espalier ...  # skip login entirely (agents/CI)
```

`--no-browser` still finishes through a callback to a random port on `localhost`,
so on a remote box the browser's machine has to reach it. The command prints the
port and the tunnel to open from that machine:

```sh
ssh -L <port>:127.0.0.1:<port> <remote-host>
```

Without a terminal there is nobody to ask which instance you mean, so pass
`--api-url <url>` or set `ESPALIER_API_URL` as well.

Tokens carry scopes (`read`, `deploy`, `exec`; each includes the previous) and
live at most 90 days. Mint and manage them from the CLI:

```sh
espalier auth token create --name ci --scope deploy --expires-in 30d
espalier auth token list
espalier auth token revoke <tokenId>
```

Config lives at `~/.espalier/config.json`, one context per Espalier instance
(URL, token and `espalier use` scope). `espalier auth login --api-url <url>`
adds a context; `espalier context list|use|rename|remove` manages them and
`--context <name>` picks one for a single command. Overridable via env:

- `ESPALIER_CONTEXT`: context to use instead of the current one

- `ESPALIER_API_URL`: API base. There is no built-in default, so set it wherever no context is saved
- `ESPALIER_API_TOKEN`: token (skips `auth login`, good for CI/agents)
- `ESPALIER_JSON=1`: force JSON output even on a TTY
- `ESPALIER_ORG` / `ESPALIER_PROJECT` / `ESPALIER_ENV`: default scope

## Quickstart

```sh
espalier auth login
espalier import owner/repo             # project + build + deploy + URL in one shot
espalier link --project my-app         # or: bind this directory to a project
espalier up                            # deploy the current directory
espalier open                          # open the app in your browser
espalier deploy logs <deploymentId> --follow
espalier env pull                      # write vars to .env.espalier
espalier pod shell <podName>           # interactive shell (exec-scope token)
```

Deployments created with a port get a generated `https://` URL on the platform
domain automatically, protected by org-member auth until you make it public
(disable with `--auto-url=false`).

## Commands

Grouped as in `espalier --help`. Run `espalier <command> --help` for flags and
subcommands.

**Core**

```
espalier auth        login | status | logout | token list|create|revoke |
                    session list|revoke|revoke-all
espalier use         <org|project|env> <id-or-slug>     save default scope
espalier link        [--status] / espalier unlink        per-directory scope
                    (.espalier/project.json, gitignored; wins over `use`)
espalier up          [dir]                              deploy the directory
espalier import      <owner/repo[#branch]>              one-shot GitHub import
espalier open        [deployment] [--dash]              open the app URL
espalier context     show | clear
espalier claude      import | list | remove             your Claude Code setup
espalier events      tail                               live org events (SSE)
espalier overview                                       org dashboard at a glance
espalier invitation  list | accept | decline | accept-all
espalier user        profile | update | avatar set | delete
espalier ui                                             interactive dashboard (TUI)
```

**Resources**

```
espalier org         list | get | update | avatar set | delete |
                    backup-settings get|set
espalier project     list | get | create | update | delete | sync |
                    icon set | background set |
                    member list|add|remove|set-role | invitation revoke
espalier env         list | get | create | delete | set-default |
                    vars get|set|unset | pull
espalier deploy      list | get | create | delete | scale | restart | rebuild |
                    cancel | rollback | logs | pods | metrics |
                    image set | history | killed list|logs |
                    auto-deploy status|enable|disable |
                    webhook-token list|create|delete | github-deployments |
                    env get|set|unset | resources get|set | volumes get|set |
                    strategy set | health-check set | build-root set
espalier db          list | get | create | delete | connection | metrics |
                    logs | psql | extension list|install|uninstall |
                    settings get|set | public enable|disable |
                    resources set | storage expand |
                    backup list|create|restore | backup-schedule get|set|clear |
                    fork | recovery | diagnose | activity | protect |
                    checkpoint create|list|group|restore|restore-group|rm |
                    ops list|get|cancel|undo | test-backup run|list |
                    trash list|restore | pooler get|set |
                    replication get|set | user list|create|rm |
                    versions | security | upgrade
espalier pod         list | get | logs | delete | exec | shell
espalier sandbox     create | list | get | update | start | stop | delete |
                    ssh | ssh-config | chat | credentials set|clear|status
espalier ssh-identity list | add | remove | import-github
espalier service     list | create | update | delete | exposure set |
                    port public enable|disable
espalier domain      list | get | create | update | delete |
                    protection get|set | validate-dns
espalier job         list | get | create | update | pause | resume | delete |
                    steps set | run | runs
espalier job-run     get | cancel | logs
espalier template    list | get | deploy | instance list|get|delete |
                    admin create|update|delete
espalier compose     list | get | deploy | redeploy |
                    auto-deploy enable|disable | delete
espalier webhook     deploy <token>                     trigger a deploy webhook
espalier observe     overview | logs | http | errors | runtime | capabilities
espalier member      list | invite | remove | set-role |
                    invites list|cancel|resend
espalier notify      channel list|create|update|delete|test|deliveries
espalier audit       list
espalier quota       show | me | members | projects
espalier doctor      [--selftest]  (superadmin)
```

**Utility**

```
espalier api         <METHOD> <path> [--data JSON|-]    raw escape hatch
espalier github      status | link | unlink | install | installations | repos |
                    branches | dockerfiles | dockerfile-info | contents
espalier tailscale   status | link | unlink | get | expose | unexpose
espalier completion  <shell>                            shell autocompletion
espalier help        [command]
```

Async operations take `--wait/--timeout` (default 10m; exceeding it exits 8).
Destructive ones require `--yes` when piped; the CLI never blocks waiting for
input in a pipe. Cursor-paginated lists (`audit list`, `job runs`) take
`--limit/--cursor/--all`. Interactive terminals (`pod exec`, `pod shell`,
`db psql`) run over a websocket and need an exec-scope token.

The `api` command reaches **any** endpoint, so the CLI has complete coverage
before a friendly wrapper exists:

```sh
espalier api GET /projects
espalier api POST /deployments/abc/scale --data '{"replicas":3}'
echo '{"replicas":3}' | espalier api POST /deployments/abc/scale --data -
```

## Global flags

- `--org / --project / --env`: scope by id or slug; overrides the saved
  context (also via `ESPALIER_ORG/PROJECT/ENV`; precedence is flag, then env
  var, then the directory link written by `espalier link`, then `espalier use`
  context)
- `--yes / -y`: skip confirmation prompts (required for destructive commands
  when stdin is not a TTY)
- `-o, --output json|table`: force the output format (default: auto by TTY)
- `--version`: print the CLI version (same as `espalier version`)

## Exit codes

`0` ok, `1` generic/network, `2` usage or refused prompt, `3` auth,
`4` not found, `5` validation/conflict, `6` rate limited, `7` server error,
`8` --wait/--timeout deadline, `130` interrupted. With `-o json` (or piped),
errors print as one-line JSON to stderr:
`{"error":{"status":429,"code":6,"message":"..."}}`.

## AI agents

Running `espalier` from an agent or a script? Read [AGENTS.md](./AGENTS.md):
it documents the output contract (JSON/NDJSON, stdout vs stderr), scoping,
pagination, rate limits, and copy-paste recipes. A Claude skill wrapping the
same material lives at [skill/SKILL.md](./skill/SKILL.md).

## TUI

`espalier ui` (aliases: `dash`, `tui`) launches an interactive bubbletea
dashboard for browsing projects, deployments, and databases. It requires a
real terminal; there is no non-interactive mode (that's what the JSON output
is for).

## Development

```sh
go build -o espalier .
go test ./...
```

Layout:

```
main.go                      entry point
cmd/                         cobra commands (one file per resource)
internal/api/client.go       Bearer-auth REST client (mirrors mcp/client.ts)
internal/config/config.go    ~/.espalier/config.json + env overrides
internal/output/output.go    TTY detection, json/table rendering, styles
internal/exitcode/           error -> stable exit code mapping
internal/tui/tui.go          bubbletea dashboard
```

Adding a command:

1. Add a `*cobra.Command` in the relevant `cmd/<resource>.go`.
2. Call `client()` for an authenticated client.
3. For reads: decode into `any`, branch on `fmtFlag()`, `output.JSON` vs
   `output.Table` (use `asList`/`pick` for schema-flexible rendering).
4. For writes: `cl.Send(method, path, body, nil)` then `output.Successf(...)`.

Endpoint reference: `apps/server/src/mcp/tools/*.ts` maps each capability to
its REST path 1:1, and `apps/server/test/auth-coverage.snapshot.json` lists
every route the server exposes.
