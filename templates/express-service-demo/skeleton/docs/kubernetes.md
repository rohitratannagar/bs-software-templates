# Kubernetes & Topology

{% if values.enableKubernetes %}
This service is wired for the Backstage **Kubernetes** and **Topology** plugins.

## Join key

| Side | Field | Value |
| --- | --- | --- |
| Catalog (`catalog-info.yaml`) | annotation `backstage.io/kubernetes-id` | `${{ values.name }}` |
| Catalog | annotation `backstage.io/kubernetes-namespace` | `${{ values.kubernetesNamespace }}` |
| Cluster resources | label `backstage.io/kubernetes-id` | `${{ values.name }}` |

When those match, the component's **Kubernetes** and **Topology** tabs show the live workloads.

## Sample manifests

See [`deploy/k8s/`](../deploy/k8s/) — Deployment, Service, and Namespace with the labels above.

These files are **not** applied automatically by the scaffolder (safe for shared clusters). Apply to a demo/sandbox cluster when you want Topology to light up:

```bash
kubectl apply -f deploy/k8s/namespace.yaml
kubectl apply -f deploy/k8s/deployment.yaml
kubectl apply -f deploy/k8s/service.yaml
```

Use a dedicated namespace (`${{ values.kubernetesNamespace }}`) — do not target production by default.
{% else %}
Kubernetes annotations were **disabled** when this service was scaffolded. Re-run the template with "Wire Kubernetes / Topology annotations" enabled, or add `backstage.io/kubernetes-id` manually.
{% endif %}
