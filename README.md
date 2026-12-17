# Backstage software templates

Local + GitHub store for Backstage scaffolder templates used in demos (industrial visit, etc.).

## Templates

| Template | Path |
| --- | --- |
| Express TypeScript Service | [`templates/express-service-demo`](./templates/express-service-demo) |

## Use from Backstage

After pushing this repo to GitHub, add a catalog location (e.g. in `app-config.local.yaml`):

```yaml
catalog:
  locations:
    - type: url
      target: https://github.com/<OWNER>/backstage-software-templates/blob/main/all-templates.yaml
      rules:
        - allow: [Template]
```

Or point at a single template:

```yaml
catalog:
  locations:
    - type: url
      target: https://github.com/<OWNER>/backstage-software-templates/blob/main/templates/express-service-demo/template.yaml
      rules:
        - allow: [Template]
```

## Demo walkthrough

See [`templates/express-service-demo/DEMO.md`](./templates/express-service-demo/DEMO.md).
