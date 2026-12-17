# Industrial visit demo — Backstage service workflow

Use this guide to walk students through how a modern internal developer platform
creates a production-ready service in minutes.

## Story you are telling

> A developer needs a new Express microservice. Instead of copying an old repo,
> they use Backstage to scaffold standards: catalog metadata, docs, CI, and CD.

## Demo flow (≈ 20–25 minutes)

### 1. Software Catalog (4 min)

1. Open Backstage → **Catalog**.
2. Show existing components, APIs, systems, and owners.
3. Explain why ownership, lifecycle, and relationships matter for large orgs.
4. Open **Example Docs** / any documented component and click **Docs** (TechDocs preview).

Talking point: *The catalog is the system of record for what software exists.*

### 2. Create from Template (8 min)

1. Go to **Create…** / **Scaffolder**.
2. Open **Express TypeScript Service**.
3. Fill the wizard live:

   | Step | Suggested demo values |
   | --- | --- |
   | Name | `visit-hello-api` |
   | Description | `Demo service for the industrial visit` |
   | Owner | `team-a` (or Guest) |
   | System | `student-services` (demo system under domain `platform`) |
   | TechDocs / OpenAPI / CI / CD | leave all enabled |
   | Deploy environment | `staging` |
   | Repo | a GitHub repo you can create under your org/user |

4. Run the template (or **Dry Run** first if you want to show generated files safely).

Talking point: *One form encodes org standards — security defaults, docs, pipelines.*

### 3. What the template produced (5 min)

In the new GitHub repository, open:

1. `catalog-info.yaml` — Component + API for the Software Catalog  
2. `docs/` + `mkdocs.yml` — TechDocs source  
3. `openapi.yaml` — API contract  
3b. `catalog-info.yaml` annotation `backstage.io/kubernetes-id` + `deploy/k8s/` labels — Kubernetes/Topology join key  
4. `.github/workflows/ci.yml` — continuous integration  
5. `.github/workflows/cd.yml` — continuous delivery (image build/push + deploy stub)  
6. `Dockerfile` — container packaging  
7. `src/` — Express TypeScript app

Talking point: *Golden path: every new service looks the same on day one.*

### 4. Catalog registration + TechDocs (4 min)

1. From the scaffolder output, click **Open in catalog**.
2. Show entity metadata, owner, links, and provided API.
3. Open the **Docs** tab and browse Home → Architecture → API → CI/CD.
4. Open the **API** entity and show the OpenAPI definition in Backstage.

Talking point: *Docs and APIs travel with the service, not in a separate wiki.*

### 5. CI/CD pipeline (4 min)

1. From the catalog links (or GitHub), open **Actions**.
2. Show the CI run (typecheck / test / build).
3. Show the CD workflow building/pushing an image (or explain the deploy stub if
   registry permissions are limited in the demo account).

Talking point: *Platform teams own the pipeline template; product teams own business code.*

## Optional live coding closer (5 min)

```bash
npm install
npm run dev
curl localhost:3000/health
curl 'localhost:3000/api/v1/hello?name=Students'
```

Change the greeting message, push, and watch CI re-run.

## Prerequisites checklist

- [ ] `yarn start` running (frontend `:3000`, backend `:7007`)
- [ ] `integrations.github.token` in `app-config.local.yaml` is a **classic** PAT with **`repo`** + **`workflow`** scopes (GitHub returns "Not Found" if `repo` is missing)
- [ ] Token owner can create repos under the GitHub user/org you pick in RepoUrlPicker
- [ ] (Optional) GHCR permissions if you want a real CD image push

Dry-run works without publishing and is a good backup if network/auth is unreliable
during the visit.

## Whiteboard diagram

```text
Developer
   │
   ▼
Backstage Software Template  ──► GitHub repo
   │                               │
   │                               ├─ Express app
   │                               ├─ catalog-info.yaml
   │                               ├─ TechDocs (mkdocs)
   │                               ├─ OpenAPI
   │                               ├─ CI workflow
   │                               └─ CD workflow
   ▼
Software Catalog ◄── register entity
   │
   ├─ Docs tab (TechDocs)
   ├─ API tab (OpenAPI)
   └─ Links to GitHub Actions
```

## Suggested Q&A answers

**Why not just use a GitHub template repo?**  
Backstage collects parameters, registers catalog entities, can notify owners, and
keeps the golden path versioned with your platform.

**Who maintains the template?**  
A platform / developer-experience team. Product teams consume it.

**Can this target GitLab/Azure DevOps?**  
Yes — swap publish + pipeline actions; the catalog/TechDocs model stays the same.
