# ${{ values.name }}

${{ values.description }}

Scaffolded with the Backstage **Express TypeScript Service** template.

## Features

- Express + TypeScript microservice
- Software Catalog entity (`catalog-info.yaml`){% if values.enableOpenApi %} + OpenAPI API entity{% endif %}
{% if values.enableTechDocs %}- TechDocs (`mkdocs.yml` + `docs/`){% endif %}
{% if values.enableCi %}- GitHub Actions CI (lint / typecheck / test / build){% endif %}
{% if values.enableCd %}- GitHub Actions CD (Docker build + push to `${{ values.containerRegistry }}`){% endif %}
{% if values.enableKubernetes %}- Kubernetes / Topology annotations + sample manifests in `deploy/k8s/`{% endif %}
- Multi-stage Dockerfile with healthcheck

## Getting started

```bash
cp .env.example .env
npm install
npm run dev
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local development with reload |
| `npm test` | Unit tests |
| `npm run build` | Compile TypeScript |
| `npm start` | Run compiled app |
| `npm run lint` | TypeScript typecheck |

## HTTP surface

- `GET /health`
- `GET /api/v1/hello?name=Ada`

Default port: **${{ values.port }}**

## Catalog

| Field | Value |
| --- | --- |
| Owner | `${{ values.owner }}` |
| Lifecycle | `${{ values.lifecycle }}` |
| System | `{% if values.system %}${{ values.system }}{% else %}(not set){% endif %}` |

Open this component in Backstage after scaffolding to explore Catalog, Docs, and CI/CD links.
