# Platform capabilities

A searchable overview of user-facing capabilities on the hosted EProvider platform. Availability can vary by plan, project permissions, and feature rollout status (see [Roadmap](./ROADMAP.md) and [Evidence and Limits](./EVIDENCE.md)).

- **AI activity** lets project administrators review measured MCP arguments and results by client, connection and operation. Provider-reported usage appears separately when available. External assistants can call tools without sharing usage totals. [What the token audit found](./verification/CODEMAP_2026-12-30.md#provider-token-audit).
- **CodeMap** can trace a function to its definition, direct callers and a matching routine in saved database migrations. An authorized client can request a trace directly or receive one through discovery. [Read the guide](https://app.eprovider.site/eproviderdocu/reference/mcp-tools).
- **AI-assisted development:** Connect compatible AI assistants over MCP to inspect project context, scaffold starters, propose migrations, manage Edge Functions, and check deployment readiness.
- **MCP integration:** OAuth-authenticated MCP endpoint with per-project consent, read-only vs. write scopes, catalog revision tracking, and a guided workflow entry point (`workflow_get_guidance`).
- **Project management:** Isolated projects with separate workspaces, schemas, API keys, sites, and role-based team access via Organizations.
- **Workspace editing** includes a file tree, live preview, problems and logs, and checkpoints. Visual Mode and Website Builder remain limited to eligible administrators.
- **Databases:** Per-project Postgres schema with a Table Editor (CSV import/export, inline edits), Schema & RLS designer, SQL Editor, and versioned Up/Down Migrations.
- **Application authentication:** Built-in per-project user sign-up, sign-in, and session tokens for generated applications.
- **Edge Functions:** Sandboxed TypeScript backend functions with per-function caller roles (`anon`, `authenticated`, `service_role`, `agent`), versioned deploys, and logs.
- **Environment variables & Secret Cloud:** Encrypted server-side secrets injected into Edge Functions as runtime environment variables, with metadata-only listing, rotation, and public-prefix protection.
- **GitHub integration:** Link a GitHub repository to a project for branch sync, commits, and repo-backed builds.
- **File storage:** Project-scoped object buckets with upload/download controls and security scanning.
- **Application previews & deployment:** Live dev-server previews, build diagnostics, reserved `.eprovider.site` preview URLs, custom domain routing, and release promotion/rollback.
- **Logs & monitoring:** Phased build logs, Edge Function logs, runtime instance status, and audit logs with automatic secret redaction.
- **Developer workflows:** Move seamlessly between AI chat and manual console editing on the same project.

## Project limits

<!-- sync:limits -->
| Project defaults | Free | Pro | Team |
| --- | --- | --- | --- |
| Projects | 2 | 10 | 25 |

[Compare public plans](https://eprovider.site/PagePricing) · [Check limits](https://app.eprovider.site/eproviderdocu/reference/limits). Confirm availability in your account.
<!-- /sync:limits -->

An AI provider may limit custom connectors by plan, region or administrator policy. Access to EProvider’s built-in AI features and access to an external assistant are separate questions.

## Choosing your project view

**Simple** groups everyday tasks in the sidebar. Some actions depend on project access and plan.

| Group | Shortcuts |
| --- | --- |
| Project | Overview, AI Assistant, AI activity, Notes |
| Build | Editor, Table Editor, Migrations, Deploy |
| Account | Settings, Appearance, Security, Download App |

Switch to **Advanced** for the full navigation, including SQL Editor, Edge Functions, API Keys and Secret Cloud. Switching views keeps the same project and permissions. **Compact** is a separate administrator beta. Its browser handoff opens an external assistant. Sign in there and check the connection and project before asking it to work. Review edits in Preview before publishing.

## Starting from a template

The [public directory](./README.md#live-demos) includes apps, storefronts, standalone pages, portfolios and marketing sites. A demo lets you try the interface with sample content. A project created in the [gallery](https://app.eprovider.site/projects?view=templates) has its own workspace and the services listed for that template. [OUTFIELD](./QUICKSTART.md#start-with-outfield) includes authentication, inventory, checkout and downloadable receipts. A static portfolio has different requirements.

## Hosted feature availability

The [live capability matrix](https://supa.eprovider.site/platform/ai-capabilities) distinguishes available features from operations that require extra checks. On 30 December 2026, hosted MCP test execution, workspace archive replacement and cross-project tenant linking were disabled. Console ZIP import and archive validation are separate features. Database backup and restore through MCP remain unavailable. See [managed database recovery](./RECOVERY.md) for the operator checks.

## Adaptive Context Engine research

The complete experimental workflow remains under evaluation. Project AI activity and [narrower workspace reads](./verification/READS_2026-12-19.md) have separate production evidence. See the [19 December verification notes](./verification/ACE_EVIDENCE_2026-12-19.md).
