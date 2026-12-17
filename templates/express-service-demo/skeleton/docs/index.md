# ${{ values.name }}

${{ values.description }}

This service was scaffolded from the **Express TypeScript Service** Backstage
software template. It ships with Software Catalog metadata, TechDocs, an OpenAPI
definition, Docker packaging, and GitHub Actions CI/CD.

## Quick start

```bash
npm install
npm run dev
```

The service listens on port **${{ values.port }}** by default.

| Endpoint | Description |
| --- | --- |
| `GET /health` | Liveness probe |
| `GET /api/v1/hello?name=Ada` | Sample greeting API |

## Ownership

| Field | Value |
| --- | --- |
| Owner | `${{ values.owner }}` |
| Lifecycle | `${{ values.lifecycle }}` |
| System | `{% if values.system %}${{ values.system }}{% else %}(not set){% endif %}` |
| Repository | `${{ values.destination.owner }}/${{ values.destination.repo }}` |

## Platform capabilities included

- **Software Catalog** — `catalog-info.yaml` registers the component{% if values.enableOpenApi %} and API{% endif %}
{% if values.enableTechDocs %}- **TechDocs** — this documentation site, built with MkDocs{% endif %}
{% if values.enableCi %}- **CI** — `.github/workflows/ci.yml` runs lint, typecheck, tests, and build{% endif %}
{% if values.enableCd %}- **CD** — `.github/workflows/cd.yml` builds and pushes a container image to `${{ values.containerRegistry }}` for `${{ values.deployEnvironment }}`{% endif %}
{% if values.enableKubernetes %}- **Kubernetes / Topology** — `backstage.io/kubernetes-id` + sample manifests in `deploy/k8s/`{% endif %}

