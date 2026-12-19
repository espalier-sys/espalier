---
title: Install grafts
description: Add, list, and remove Espalier grafts with espalierctl or Helm values, and set the trust policy that controls which grafts can load.
sidebar:
  order: 2
---

To add a graft to your instance, install it with `espalierctl` or Helm values. The list of grafts is part of the instance's configuration: a `grafts` list in the Espalier chart values. `espalierctl graft` edits that list on hosts set up by the [installer](/start/install/). GitOps setups edit it in Git. In both cases, a change rolls Espalier out like [an upgrade](/operate/upgrades/).

:::caution
Only install grafts you trust. A graft runs with the same access as Espalier. `espalierctl` shows what a graft asks for before it installs anything.
:::

## Install with espalierctl

1. Find a graft:

   ```sh
   sudo espalierctl graft search
   ```

2. Review its versions, and which of them work with your instance:

   ```sh
   sudo espalierctl graft info announcements
   ```

3. Add the graft:

   ```sh
   sudo espalierctl graft add announcements --apply
   ```

`add` selects the newest version that works with your Espalier, unless you give a version with `<id>@<version>`. It then runs these checks on the server:

1. It checks the download against its digest, and the signature against your [trust policy](#trust).
2. It checks the graft against your Espalier version, the doors it uses, and the grafts it depends on.
3. It lists the database migrations that would run. No graft SQL runs at this point.

`espalierctl` then shows the graft's capabilities, the core tables it reads, its paths outside its own ID, and its routes open to anyone. It also checks that any CRDs the graft requires exist.

A graft's migrations run with Espalier's database user. If a graft ships a Helm chart, `espalierctl` installs it with cluster-admin rights and asks you to type the graft's ID first. To accept a chart with `--yes`, add `--allow-chart`. Community grafts cannot ship a chart.

After you confirm, Espalier rehearses the migrations inside a transaction and rolls them back. If that passes, `espalierctl` writes the graft into your values. `--apply` rolls Espalier out immediately. Without it, run `sudo espalierctl update` when you are ready.

### Commands

| Command                                         | Action                                                                                                         |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `espalierctl graft search [term]`               | Searches the Extension Marketplace and your taps.                                                              |
| `espalierctl graft info <id>`                   | Shows a graft's tier, publisher, versions, and compatibility.                                                  |
| `espalierctl graft add <id>[@version]`          | Installs from the Extension Marketplace.                                                                       |
| `espalierctl graft add ./file.graft`            | Installs a file. Espalier stores it in its database, so this works offline and on clusters with several nodes. |
| `espalierctl graft add https://.../x.graft`     | Installs from an `https` address, pinned to the digest it had when you added it.                               |
| `espalierctl graft list`                        | Shows what is installed, whether it is running, and recent server messages about grafts.                       |
| `espalierctl graft upgrade [id]`                | Moves to the newest compatible version. Refer to [Upgrade and roll back grafts](/grafts/upgrades/).            |
| `espalierctl graft rollback <id>`               | Returns to the previous version and its data.                                                                  |
| `espalierctl graft remove <id>`                 | Uninstalls the graft. Its data stays.                                                                          |
| `espalierctl graft remove <id> --purge --apply` | Uninstalls the graft and deletes its schema, stored files, and settings.                                       |
| `espalierctl graft pool <id> [n\|default]`      | Shows or sets the database connections the graft can open per pod.                                             |
| `espalierctl graft tap add\|list\|remove`       | Manages [taps](#add-a-tap).                                                                                    |
| `espalierctl graft trust [level]`               | Shows or sets the [trust policy](#trust).                                                                      |

`add` and `upgrade` accept these flags:

| Flag                  | Effect                                                    |
| --------------------- | --------------------------------------------------------- |
| `--yes`               | Skips the confirmation prompt.                            |
| `--dry-run`           | Runs every check and changes nothing.                     |
| `--apply`             | Rolls Espalier out afterward.                             |
| `--allow-third-party` | With `--yes`, accepts a graft that Espalier did not make. |
| `--allow-chart`       | With `--yes`, accepts a graft's Helm chart.               |

If a graft includes a cluster chart for CRDs or RBAC, `add` installs it as the Helm release `espalier-graft-<id>`. `remove` leaves that release in place and prints the `helm uninstall` command.

## Install with Helm values

Add an entry to your values. The graft's [Extension Marketplace](https://espalier.cret.uk/extensions) page shows the entry to copy.

```yaml
grafts:
  - id: announcements
    version: <version>
    digest: sha256:<digest>

graftSettings:
  trust: listed
```

`digest` is the SHA-256 of the `.graft` file. It is required, and Espalier does not install a graft whose bytes do not match. `source` is optional and defaults to the Extension Marketplace. Set it to an `https://` address to install from elsewhere.

A graft with a cluster chart needs that chart installed as its own HelmRelease.

## Where grafts come from

| Kind      | Publisher                                           | How Espalier identifies it                                          | Label                         |
| --------- | --------------------------------------------------- | ------------------------------------------------------------------- | ----------------------------- |
| Official  | Espalier                                            | Signed with Espalier's key                                          | **Official**                  |
| Community | Another author, listed in the Extension Marketplace | Signed with the author's key, from a listing that Espalier signed   | **Community · by** the author |
| Tap       | Anyone, from a tap you added                        | Signed with the tap's key, which you trusted when you added the tap | **Tap:** its name             |

An Espalier maintainer reviews a community graft when it is first listed. Each new version passes automated checks, but no one reviews it by hand. Espalier does not check taps.

## Trust

:::danger
A graft that Espalier did not make runs inside Espalier with no sandbox. It can read your secrets and database, sign in as any user, and change the apps on your cluster. Espalier cannot limit what it does, and nobody at Espalier reviews its updates. Only install it if you would give its publisher full control of your server.

Before it installs one, `espalierctl` asks you to type the graft's ID. With `--yes`, also pass `--allow-third-party`. Grafts listed in `grafts` in your Helm values skip this prompt.
:::

`graftSettings.trust` controls which grafts can load. To load only Espalier's own grafts, set it to `official`:

| Policy             | Loads                                                                             |
| ------------------ | --------------------------------------------------------------------------------- |
| `official`         | Only Espalier's own grafts                                                        |
| `listed` (default) | Official and community grafts, and grafts signed by a key in `graftSettings.keys` |
| `taps`             | All of the above, and grafts from taps you added                                  |
| `any`              | Unsigned grafts too. Anything in the grafts directory runs.                       |

`signed` is an older name for `listed`, and it still works.

To change the policy, run the following command:

```sh
sudo espalierctl graft trust taps --apply
```

A publisher can also give you a public key, a short base64 string from [`graft keygen`](/grafts/build/publishing/#sign-a-graft). To trust grafts signed with it, run `sudo espalierctl config edit` and add the key to `graftSettings.keys`.

The Extension Marketplace can revoke a version or delist a community graft. `espalierctl` does not offer or install a revoked version. An instance that has it refuses to load it on its next start.

## Add a tap

A tap is a catalog of grafts in a folder on an `https` host.

1. Add the tap. The command shows the tap's signing key and asks you to confirm it.

   ```sh
   sudo espalierctl graft tap add acme https://grafts.example.com/espalier
   ```

2. Allow taps in your trust policy:

   ```sh
   sudo espalierctl graft trust taps --apply
   ```

3. Install a graft with the tap's name in front:

   ```sh
   sudo espalierctl graft add acme/notes --apply
   ```

Every graft from a tap must be signed with the tap's key.

With Helm values:

```yaml
graftSettings:
  trust: taps
  taps:
    - name: acme
      url: https://grafts.example.com/espalier
      key: <the key that tap add showed>
grafts:
  - id: notes
    version: <version>
    digest: sha256:<digest>
    tap: acme
```

An instance has one graft per ID, whatever its source. `espalierctl` refuses `acme/notes` if a `notes` graft from another source is installed.

## View installed grafts

Go to **Instance admin** > **Grafts**. The page lists each graft with its status, signature, capabilities, core table reads, and routes, including routes open to anyone. A failed graft shows the phase it failed in and the reason. Settings that a graft adds appear in **Instance admin** > **Configuration**.

## Settings

| Value                             | Environment variable             | Default                                                                                                                              |
| --------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `grafts`                          | `ESPALIER_GRAFTS`                | None                                                                                                                                 |
| `graftSettings.trust`             | `ESPALIER_GRAFT_TRUST`           | `listed`. One of `official`, `listed`, `taps`, or `any`.                                                                             |
| `graftSettings.registrySignature` | `ESPALIER_REGISTRY_SIGNATURE`    | `required`. Set `auto` to accept an unsigned revocation list from a registry you run yourself.                                       |
| `graftSettings.taps`              | `ESPALIER_GRAFT_TAPS`            | None. Each tap has a `name`, `url`, and `key`.                                                                                       |
| `graftSettings.keys`              | `ESPALIER_GRAFT_KEYS`            | None                                                                                                                                 |
| `graftSettings.marketplaceUrl`    | `ESPALIER_GRAFT_MARKETPLACE_URL` | `https://espalier.cret.uk/assets/registry`                                                                                           |
| `graftSettings.strict`            | `ESPALIER_GRAFTS_STRICT`         | `false`. When true, a graft that fails stops the pod instead of being skipped. The rollout halts and the previous pods keep serving. |
| `graftSettings.safeMode`          | `ESPALIER_GRAFTS_SAFE_MODE`      | `false`. When true, no grafts load.                                                                                                  |
| `graftSettings.pools`             | `ESPALIER_GRAFT_POOLS`           | None. Database connections per pod by graft ID, for example `{ greenhouse: 15 }`.                                                    |
|                                   | `ESPALIER_GRAFT_DB_POOL`         | `3`. Database connections per pod for grafts that do not ask for a size.                                                             |

## Database connections

Each graft opens its own pool of database connections on every server and worker pod. A graft asks for a size in its [`graft.json`](/grafts/build/manifest/). Greenhouse asks for 10. To change a graft's size, run the following command:

```sh
sudo espalierctl graft pool greenhouse 15 --apply
```

To return to the size the graft asks for, use `default` instead of a number.

Connections open when needed and close after about 10 seconds idle. Every pod can open its whole pool at once, and during an update the old and new server pods run side by side.

Espalier compares this peak against the database's `max_connections` at boot and in **Instance admin** > **Grafts**:

- Past 80% of usable connections, Espalier warns.
- Past 100%, Espalier reports that the budget is exceeded. With `graftSettings.strict`, new pods refuse to start and the rollout halts.

When the database runs out of connections, new requests fail until connections free up. Lower a pool or raise `max_connections`.

## Related resources

- [Upgrade and roll back grafts](/grafts/upgrades/) - Move between versions and keep the graft's data.
- [Troubleshooting grafts](/grafts/troubleshooting/) - Find out why a graft did not load.
- [Run Greenhouse](/operate/greenhouse/) - Install and configure the largest first-party graft.
