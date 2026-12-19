---
title: Manage Espalier with Terraform and OpenTofu
description: Manage Espalier projects, apps, databases, domains, variables, and jobs from HCL with the espalier-sys/espalier provider for Terraform and OpenTofu.
sidebar:
  order: 9
---

The `espalier-sys/espalier` provider lets you describe Espalier projects, apps, databases, and jobs in HCL and keep them in version control, instead of creating them by hand in the dashboard. One binary serves both Terraform and OpenTofu, and it uses the same API client as the `espalier` CLI.

## Prerequisites

- An Espalier instance.
- An [API token](/account/tokens/) or a saved sign-in from `espalier auth login`.
- Terraform or OpenTofu.
- Go, to build the provider locally.

## Install the provider

The provider is not yet on a public registry. To use it, build it and point your client at the build.

1. Build the provider:

   ```sh
   cd apps/cli && go build -o terraform-provider-espalier ./tofu-provider
   ```

2. Add a development override to `~/.terraformrc` or `~/.tofurc`:

   ```hcl
   provider_installation {
     dev_overrides {
       "espalier-sys/espalier" = "/absolute/path/to/apps/cli"
     }
     direct {}
   }
   ```

With a development override, you do not run `init`. `plan`, `apply`, and `destroy` work as usual.

## Configure the provider

```hcl
terraform {
  required_providers {
    espalier = {
      source = "espalier-sys/espalier"
    }
  }
}

provider "espalier" {}
```

The provider reads the instance URL and token from these places, in order:

1. The `api_url` and `token` attributes on the provider block.
2. The `ESPALIER_API_URL` and `ESPALIER_API_TOKEN` environment variables.
3. The token saved by `espalier auth login`.

In CI, set the two environment variables.

## Example

The following configuration creates a project with a database, an app, a variable, a domain, and a scheduled job.

```hcl
resource "espalier_project" "midnight" {
  organization_id = var.organization_id
  name            = "Midnight"
}

resource "espalier_database" "db" {
  project_id = espalier_project.midnight.id
  name       = "midnight"
}

resource "espalier_deployment" "web" {
  project_id = espalier_project.midnight.id
  name       = "web"
  image      = "ghcr.io/example/midnight-web:1.4.0"
  port       = 3000
  replicas   = 2
}

resource "espalier_env_var" "database_url" {
  deployment_id = espalier_deployment.web.id
  key           = "DATABASE_URL"
  value         = "$${{resource.midnight.connection_string}}"
}

resource "espalier_ingress" "www" {
  project_id    = espalier_project.midnight.id
  deployment_id = espalier_deployment.web.id
  host          = "midnight.example.com"
}

resource "espalier_job" "nightly" {
  project_id = espalier_project.midnight.id
  name       = "nightly-report"
  schedule   = "0 3 * * *"

  steps {
    name    = "report"
    image   = "ghcr.io/example/midnight-report:1.0.0"
    command = "node report.js"
  }
}
```

The `DATABASE_URL` value is a reference that Espalier resolves when the pod starts. The password does not appear in state.

:::note
A reference needs the database to be connected to the app, and the provider does not create that connection. To connect the database, use **Use a resource** on the app's **Variables** tab, or a [`score.yaml`](/deploy/score/) file.
:::

## Resources

| Resource              | Manages                                                                                                                               | Replaced when these change                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `espalier_project`    | A project in an organization                                                                                                          | `organization_id`, `slug`                                       |
| `espalier_deployment` | An app that runs a [container image](/deploy/image/). Image and replica changes roll the app in place.                                | `project_id`, `environment_id`, `name`, `port`, `start_command` |
| `espalier_database`   | A [managed Postgres database](/data/databases/). Exposes `host`, `port`, `database_name`, and `status`. Does not expose the password. | Every attribute                                                 |
| `espalier_ingress`    | A [custom domain](/deploy/domains/#add-a-custom-domain) routed to an app                                                              | `project_id`, `deployment_id`                                   |
| `espalier_env_var`    | One [variable](/run/environments/) on an app. Other variables stay as they are. A `secret` value is write-only.                       | `deployment_id`, `key`                                          |
| `espalier_job`        | A scheduled or on-demand [job](/run/jobs/) made of image steps                                                                        | `project_id`                                                    |

The provider creates only image-based apps. To create an app from a repository, use the dashboard or `espalier deploy create --github`. The provider can then read that app and set its variables.

## Import existing resources

Each resource supports `import`. IDs are the Espalier IDs in URLs. Two resources use composite IDs:

```sh
tofu import espalier_env_var.database_url <deployment id>:DATABASE_URL
tofu import espalier_ingress.www <project id>:<ingress id>
```

## Related resources

- [Manage API tokens](/account/tokens/) - Create a token for the provider to use in CI.
- [Connect an app to a database or app](/deploy/connect-resources/) - Create the connection that a `${{resource...}}` reference needs.
