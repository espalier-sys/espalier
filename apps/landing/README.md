# Landing

The marketing site at <https://espalier.cret.uk>. A SvelteKit app styled with Tailwind. It shares
no UI code with `apps/frontend`.

## Run it

```sh
pnpm --filter landing dev       # http://localhost:5173
pnpm --filter landing build     # Cloudflare Worker output in .svelte-kit/cloudflare/
pnpm --filter landing preview
```

The landing Worker handles request-time data and is deployed with `apps/landing/wrangler.jsonc`.
`scripts/prepare-cloudflare.mjs` copies the generated docs into the same asset bundle at `/docs`.

## Layout

- `src/routes/`: one folder per page. The home page is `+page.svelte`, and the others are
  `compare`, `self-hosted-paas`, `credits`, `templates` and `extensions`, plus `llms.txt` and
  `sitemap.xml`.
- `src/lib/components/`: the sections of the home page and the pieces they share.
- `src/lib/server/`: server-only code. `registry.ts` reads templates and extensions from the Espalier
  registry.
- `src/lib/credits.generated.json`: written by `pnpm credits` at the repo root. Don't edit it by
  hand.
- `static/`: logos, brand art, fonts and favicons.
- `src/lib/assets/fonts/Allo/`: the Allo files come from `scripts/fonts/subset-allo.py`. Don't edit
  them by hand; the [frontend README](../frontend/README.md#fonts) says how to regenerate them.

## Environment

- `REGISTRY_URL`: optional. Where `/templates` and `/extensions` read from. Defaults to
  `https://espalier.cret.uk/assets/registry`.
- `GITHUB_TOKEN`: optional. Used by `/credits` when it asks the GitHub API for contributors, to
  avoid the unauthenticated rate limit.

The `/relay` analytics proxy sends PostHog the visitor's address from SvelteKit's platform client
address as `X-Forwarded-For`, and never passes on what the visitor sent. If the address is missing,
the relay still forwards the event without one.

## Shipping

CI builds the site on any pull request that touches `apps/landing`. Pushes to `main` deploy it with
`.github/workflows/deploy-web.yml` when the Cloudflare repository secrets are configured.

## Brand assets

This site holds the project's Espalier brand assets. They are not covered by the AGPL. Forks that
redistribute a modified version must replace them. [TRADEMARK.md](../../TRADEMARK.md) lists every
covered path, including:

- `static/logo/`, `static/favicon/`, `static/brand/`
- `src/lib/components/Logo.svelte`
- `src/lib/mark.ts`, `src/lib/mark3d.ts`
