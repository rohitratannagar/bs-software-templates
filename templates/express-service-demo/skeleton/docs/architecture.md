# Architecture

`${{ values.name }}` is a small Express TypeScript microservice with a clear
separation of concerns:

```text
src/
  index.ts                 # process bootstrap / listen
  app.ts                   # Express app composition
  routes/
    health.ts              # liveness endpoint
    hello.ts               # sample business endpoint
  middleware/
    requestLogger.ts       # structured HTTP logging (pino)
    errorHandler.ts        # centralized error responses
```

## Design choices

- **TypeScript** for safer refactors and clearer API contracts
- **Helmet + CORS** for baseline HTTP hardening
- **pino / pino-http** for structured logs that work well in containers
- **OpenAPI** as the source of truth for the public HTTP surface
- **Multi-stage Dockerfile** to keep runtime images small

## Runtime configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `${{ values.port }}` | HTTP listen port |
| `LOG_LEVEL` | `info` | pino log level |
| `NODE_ENV` | `development` | Node environment |

## Suggested next steps

1. Replace `/api/v1/hello` with your domain routes
2. Add authentication middleware (JWT / session)
3. Wire a database client and health checks for dependencies
4. Replace the CD deploy stub with your real delivery mechanism
