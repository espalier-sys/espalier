# Espalier launch checklist

This checklist covers the external state that code and CI cannot create by themselves.

## GitHub

- Recreate the remote repository as a public repository under `espalier-sys/espalier`.
- Set the homepage to `https://espalier.systems` once DNS is ready.
- Add topics: `paas`, `kubernetes`, `self-hosted`, `sveltekit`, `nestjs`, `swiftui`, `infrastructure`.
- Enable branch protection for `main` and require the CI, server, frontend, contract, Go and action checks.
- Allow GitHub Actions to read and write repository contents and publish packages.
- Enable private vulnerability reporting and Dependabot or the hosted Renovate App.
- Upload `brand/espalier/espalier-github-avatar.png` as the organization avatar.

## Domains and hosting

- Point `espalier.systems` at the landing site.
- Point `docs.espalier.systems` at the static documentation site.
- Point `assets.espalier.systems` at the release bucket and configure immutable cache headers for versioned assets.
- Point `status.espalier.systems` at the status deployment if it is enabled.
- Configure `PUBLIC_SITE_URL` and `PUBLIC_DOCS_URL` in the landing deployment.
- Configure TLS and redirect all HTTP traffic to HTTPS.

## Release credentials

- Publish `ghcr.io/espalier-sys/espalier/{frontend,server,mcp,r2-proxy,fc-builder,registry,sandbox}` packages from Actions.
- Make the container packages public after the first successful release.
- Publish `oci://ghcr.io/espalier-sys/espalier/charts/espalier` and `espalier-member`.
- Publish `install.sh`, signatures, update notes and the graft registry to `assets.espalier.systems`.
- Configure release secrets for R2, graft signing, optional Datadog markers and optional Flux reconciliation.
- Configure npm trusted publishing for `@espalierlabs/graft-sdk` and `@espalierlabs/graft-ui`.
- Sign and verify the first installer, images and chart.

## Application services

- Create the GitHub App used for repository deploys and set its callback and webhook URLs to the production domain.
- Configure SMTP for sign-in codes and account mail.
- Configure S3-compatible backup storage and run a restore drill.
- Configure the registry, metrics, logs and ingress controller for the production cluster.
- Verify the tenant NetworkPolicy enforcer and enable gVisor or Kata before accepting untrusted workloads.
- Create the first superadmin through the one-time claim flow.

## iPhone

- Reserve the bundle identifier and App Store Connect app.
- Configure Associated Domains, APNs, privacy labels and TestFlight review credentials.
- Test login, push, logs and rollback against the production test instance before App Store submission.

## Release gate

1. Push the clean repository.
2. Run all GitHub Actions on `main`.
3. Publish the first `0.1.0` images and charts.
4. Install on a disposable Kubernetes cluster using the public endpoints.
5. Deploy an image and a Git application, attach a test domain, inspect logs and roll back.
6. Confirm notifications, audit, secret redaction and tenant isolation.
7. Promote the repository to public access and announce the release.
