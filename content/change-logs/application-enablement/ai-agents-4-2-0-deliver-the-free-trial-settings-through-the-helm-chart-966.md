---
date: ""
title: deliver the free trial settings through the Helm chart (#966)
product_area: Application enablement & solutions
change_type:
  - value: change-QHu1GdukP
    label: Feature
component:
  - value: component-VtytA3d55
    label: AI Agents
build_artifact:
  - value: tc--gWykZ78v
    label: ai-agents
ticket: MTM-67390
version: 4.2.0
---
Stacked on #711. Extends the tenant option delivery from #861 to the
free trial settings, so each environment can set them in its Helm values
instead of by hand.

Related docs ops PR:
https://github.com/Cumulocity-IoT/c8y-docs-ops/pull/1617

## Summary

- **Trial settings that are not secret** come from new Helm values under
`deploy.aiAgentsTenantOptions.trial`. They are written as `trial.*`
tenant options in category `ai`.
- **The two OpenAI admin keys** come from the Secret that
`deploy.aiAgentsTenantOptionsSecretName` already names, under two new
keys. They are written as encrypted `credentials.trial.*` options.
- The rules from #861 still apply:
- An empty value is not written, so the tenant keeps the option it has,
or the service default.
- With the defaults, the chart renders the same Job as before and makes
no tenant calls.
  - Setting any trial value now also adds the init container.
- **Only one admin key set:** the init script warns but doesn't fail,
because the tenant may already hold the other key.

The trial is offered only to Cumulocity trial tenants, whose tenant
custom property `externalReference` is `C8Y_TRIAL`
(`trial.controller.ts`). These settings make the trial available, and
the tenant check still applies.

## Ops: enabling it

```yaml
deploy:
  aiAgentsTenantOptions:
    trial:
      poolUsd: "500"
      # Optional:
      # allowanceUsd: ""
      # durationDays: ""
      # usagePolicyUrl: ""
      # defaultModel: ""
      # rateLimitTokensPerMinute: ""
  aiAgentsTenantOptionsSecretName: ai-agents-tenant-options
```

| Value under `deploy.aiAgentsTenantOptions.trial` | Tenant option |
Service default |
|---|---|---|
| `allowanceUsd` | `trial.allowance-usd` | `TRIAL_ALLOWANCE_USD` in
`@c8y/ai-types` |
| `durationDays` | `trial.duration-days` | `TRIAL_DURATION_DAYS` in
`@c8y/ai-types` |
| `poolUsd` | `trial.pool-usd` | `500` |
| `usagePolicyUrl` | `trial.usage-policy-url` |
`https://openai.com/policies/usage-policies` |
| `defaultModel` | `trial.default-model` | `gpt-5.6-luna` |
| `rateLimitTokensPerMinute` | `trial.rate-limit-tokens-per-minute` |
`2000000` |

Secret:

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: ai-agents-tenant-options
type: Opaque
stringData:
  otel_exporter_otlp_headers: Authorization=Bearer <token>   # optional, from #861
  openai_admin_key_read: <OpenAI admin key with read scope>
  openai_admin_key_write: <OpenAI admin key with write scope>
```

| Secret key | Tenant option |
|---|---|
| `openai_admin_key_read` | `credentials.trial.openai-admin-key-read`.
When unset, the trial is off |
| `openai_admin_key_write` | `credentials.trial.openai-admin-key-write`
|

## Testing

- `helm lint` passes.
- `helm template` with the defaults renders no init container.
- Setting only one trial value, or only the Secret name, renders the
init container with the new env vars and `secretKeyRef`s.
- I ran the rendered init script with a stubbed `curl`:
  - Values are trimmed and empty ones skipped.
  - It writes the `trial.*` and `credentials.trial.*` options.
  - It warns when only one admin key is set.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

---------

Co-authored-by: Claude Opus 5.5 <noreply@anthropic.com>