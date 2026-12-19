---
name: espalier-cli
description: Deploy and manage apps, databases, scheduled jobs, domains, and logs on Espalier, a self-hostable app platform, via the espalier CLI. Use when deploying from GitHub or an image, scaling or restarting deployments, tailing logs, managing env vars, running jobs, creating databases, or scripting against the Espalier API.
---

# espalier CLI

`espalier` drives an Espalier instance over the same `/apiv1` REST API as the web UI. Full agent contract: `AGENTS.md` next to this skill (apps/cli/AGENTS.md in the repo).

## Setup

- Auth: `export ESPALIER_API_URL=https://espalier.example.com ESPALIER_API_TOKEN=orch_xxx` (mint via `espalier auth token create --name x --scope deploy --expires-in 30d`, or web Settings, API Tokens). Scopes nest: read < deploy < exec (exec covers `pod exec/shell`, `db psql`).
- Scope: flags `--org/--project/--env` beat env vars `ESPALIER_ORG/PROJECT/ENV`, which beat the saved `espalier use ...` context. Values are ids or slugs.

## Output and exit codes

- Piped output is JSON on stdout; status lines go to stderr. `ESPALIER_JSON=1` or `-o json` forces it.
- `events tail` emits NDJSON; `--follow` log commands stream plain lines, except piped `observe logs --follow`, which emits JSON entries.
- Errors in JSON mode: one stderr line `{"error":{"status":<http>,"code":<exit>,"message":"..."}}`.
- Exit codes: 0 ok, 1 generic, 2 usage/refused prompt, 3 auth, 4 not found, 5 validation, 6 rate limited, 7 server, 8 wait timeout, 9 deploy-failed (build failed), 10 deploy-crashing (pods crashing or rollout unhealthy), 11 checks-failed (`espalier doctor`), 130 interrupted.

## Rules

- Destructive commands (delete/revoke/restore) need `--yes` when not a TTY; the CLI never prompts in a pipe (it exits 2 instead).
- Async ops (`deploy create|scale|start|restart|rebuild|rollback`, `deploy image set`, `up`, `import`, `db create`, `db backup create|restore`, `db fork`, `db checkpoint restore`, `db ops get`, `db test-backup run`, `db trash restore`, `db upgrade`, `job run`) take `--wait --timeout 10m`; deadline exits 8. `db diagnose <id>` explains database health and exits 10 when it is down. `db versions` lists Postgres majors; `db security <id>` lists CVEs and the fix; `db upgrade <id> --to <major> --yes` takes Postgres offline for the in-place step.
- Paginated lists (`audit list`, `job runs`) take `--limit/--cursor/--all`; JSON includes `nextCursor`.
- Rate limit is 600 req/60s per `orch_` token (200 req/60s per IP otherwise); 429s carry `Retry-After`. Prefer `--wait` (server long-poll) or `espalier events tail --types ...` over polling.
- Anything without a wrapper: `espalier api METHOD /path [--data JSON|-]`. Route list: `apps/server/test/auth-coverage.snapshot.json`.

## Rollout flow

- Deployment `--wait` long-polls `GET /deployments/:id/rollout` until a terminal phase: `live`/`stopped` exit 0, `build_failed` exits 9, `crashing`/`unhealthy` exit 10. `unhealthy` (new pods failing, old ones serving) is a failure.
- On failure stderr gets `build.error` or each failing pod's reason plus a log tail. In JSON mode stdout gets `{deploymentId, releaseId, phase, url, build, pods, hint}`, also on exit 9/10.
- `espalier deploy status <id>` answers "is it live, and if not why" once; `espalier up` waits by default when piped and keeps build logs on stderr in JSON mode.
- Mutations return `rolloutSince`/`releaseId`; the CLI pins the wait to them so a restart can't read `live` off old pods.
- Retrying a mutation after a timeout: reuse `ESPALIER_IDEMPOTENCY_KEY=<stable value>` for that command so the server replays instead of redoing it. `deploy rollback <id>` with no history id goes to the previous image.

## Common commands

```sh
espalier deploy create --name web --github owner/repo#main --port 3000 --wait
espalier up --wait -o json | jq -r .url       # local dir; exit 9 build failed, 10 crashing
espalier deploy status <id>                   # phase + why; --wait to block
espalier deploy rollback <id> --yes --wait    # back to the previous release
espalier logs <id> -f                         # --build for build logs
espalier env pull -o json                     # [{key, value, secret}], secrets value null
espalier deploy scale <id> 3 --wait
espalier env vars set --file .env             # --secret for write-only vars
espalier deploy env set <id> KEY=VAL          # per-deployment, pods restart
espalier db create --name pg --wait && espalier db connection <id>
run_id=$(espalier job run <jobId> --wait | jq -r .id); espalier job-run logs "$run_id"
espalier events tail --types deployment.changed,build.changed
```

## Write a script

Discover and call any operation by id (spec cached in `~/.espalier/agent-spec.json`, works offline once fetched):

```sh
espalier api search "deployment logs" -o json | jq -r '.[0].operationId'
espalier api describe deployments_rollout_get          # params, schemas, scope, destructive/sensitive
espalier api deployments_rollout_get -p id=<uuid> -q wait=1 -q timeout=120
espalier api deployments_env_set -p id=<uuid> -d @env.json --yes   # destructive: --yes off a TTY
```

Chain with jq, e.g. every crashing deployment in a project:

```sh
for id in $(espalier api projects_deployments_list -p id=$PROJECT | jq -r '.[].id'); do
  espalier api deployments_rollout_get -p id=$id | jq -c --arg id $id 'select(.phase=="crashing" or .phase=="build_failed") | {id:$id,phase,hint}'
done
```

`-p` path params, `-q` query params, `-d` JSON / `@file` / `-`. `espalier api METHOD /path` still works.
