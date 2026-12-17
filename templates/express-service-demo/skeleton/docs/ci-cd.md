# CI/CD

This repository was scaffolded with GitHub Actions pipelines so teams start with
a working delivery path on day one.

## Continuous Integration

{% if values.enableCi %}
Workflow: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)

On every push and pull request to `main`, CI runs:

1. Dependency install
2. Typecheck
3. Unit tests
4. Production build

Node.js version: **${{ values.nodeVersion }}**
{% else %}
CI was **disabled** when this service was scaffolded. Add
`.github/workflows/ci.yml` when you are ready to enforce quality gates.
{% endif %}

## Continuous Delivery

{% if values.enableCd %}
Workflow: [`.github/workflows/cd.yml`](../.github/workflows/cd.yml)

On pushes to `main` (and via `workflow_dispatch`), CD:

1. Builds a multi-stage Docker image
2. Pushes it to **${{ values.containerRegistry }}**
3. Runs a deploy stub against the **${{ values.deployEnvironment }}** environment

Replace the deploy stub with your real rollout (Kubernetes, ECS, Cloud Run,
VM scripts, etc.).
{% else %}
CD was **disabled** when this service was scaffolded. Enable a release workflow
when the service has a target environment.
{% endif %}

## Catalog annotations

The Software Catalog entity links this repository through:

- `github.com/project-slug`
{% if values.enableTechDocs %}- `backstage.io/techdocs-ref`{% endif %}
{% if values.enableCd %}- `demo.backstage.io/environment` → `${{ values.deployEnvironment }}`{% endif %}
