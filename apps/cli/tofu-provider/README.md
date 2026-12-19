# terraform-provider-espalier

One binary for Terraform and OpenTofu. It talks to an Espalier instance with the same
API client the `espalier` CLI uses, so anything the CLI can reach, this can too.

```hcl
terraform {
  required_providers {
    espalier = {
      source = "espalier-sys/espalier"
    }
  }
}

provider "espalier" {
  # api_url and token fall back to ESPALIER_API_URL / ESPALIER_API_TOKEN,
  # then to the login saved by `espalier auth login`.
}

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
  image      = "ghcr.io/hackclub/midnight-web:1.4.0"
  port       = 3000
  replicas   = 2
}

# Read the database live instead of copying a password into state. The value
# resolves when the pod starts and follows the database through a restore or
# a password rotation. Connect the database to the app in the dashboard, or
# let Espalier do it when the app starts from a score.yaml.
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
    image   = "ghcr.io/hackclub/midnight-report:1.0.0"
    command = "node report.js"
  }
}
```

## Resources

| Resource | Backed by |
| --- | --- |
| `espalier_project` | `POST /projects`, `PATCH /projects/:id` |
| `espalier_deployment` | `POST /projects/:id/deployments`, image and scale endpoints |
| `espalier_database` | `POST /projects/:id/databases` |
| `espalier_ingress` | `POST /projects/:id/ingresses` |
| `espalier_env_var` | `PUT /deployments/:id/env`, leaving other variables alone |
| `espalier_job` | `POST /projects/:id/jobs`, `PUT /jobs/:id/steps` |

Secrets never enter state: a database resource exposes host, port and name but not
the password, and a secret env var is write-only.

## Building

```sh
cd apps/cli
go build -o terraform-provider-espalier ./tofu-provider
```

For local use, point a dev override at the binary:

```hcl
# ~/.terraformrc or ~/.tofurc
provider_installation {
  dev_overrides {
    "espalier-sys/espalier" = "/absolute/path/to/apps/cli"
  }
  direct {}
}
```

## Releasing

`.goreleaser.yml` in this directory builds the platform matrix, signs the checksums
with GPG and publishes a GitHub release. Both the Terraform Registry and
`registry.opentofu.org` pull from that release feed; each needs a one-time submission
with the signing key.
