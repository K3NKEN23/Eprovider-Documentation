# Platform capabilities

A searchable overview of user-facing capabilities on the hosted EProvider platform. Availability can vary by plan, project permissions, and feature rollout status (see [Roadmap](./ROADMAP.md) and [Evidence and Limits](./EVIDENCE.md)).

- **AI activity** lets project administrators review measured MCP arguments and results by client, connection and operation. Provider-reported usage appears separately when available. [Production measurements and limitations](./verification/LOOKUP_2026-12-19.md).
- **AI-assisted development:** Connect compatible AI assistants over MCP to inspect project context, scaffold starters, propose migrations, manage Edge Functions, and check deployment readiness.
- **MCP integration:** OAuth-authenticated MCP endpoint with per-project consent, read-only vs. write scopes, catalog revision tracking, and a guided workflow entry point (`workflow_get_guidance`).
- **Project management:** Isolated projects with separate workspaces, schemas, API keys, sites, and role-based team access via Organizations.
- **Workspace editing:** Browser Code Editor with Beginner, Developer, and Visual modes, file tree, live preview, problems/logs dock, and checkpoints.
- **Databases:** Per-project Postgres schema with a Table Editor (CSV import/export, inline edits), Schema & RLS designer, SQL Editor, and versioned Up/Down Migrations.
- **Application authentication:** Built-in per-project user sign-up, sign-in, and session tokens for generated applications.
- **Edge Functions:** Sandboxed TypeScript backend functions with per-function caller roles (`anon`, `authenticated`, `service_role`, `agent`), versioned deploys, and logs.
- **Environment variables & Secret Cloud:** Encrypted server-side secrets injected into Edge Functions as runtime environment variables, with metadata-only listing, rotation, and public-prefix protection.
- **GitHub integration:** Link a GitHub repository to a project for branch sync, commits, and repo-backed builds.
- **File storage:** Project-scoped object buckets with upload/download controls and security scanning.
- **Application previews & deployment:** Live dev-server previews, build diagnostics, reserved `.eprovider.site` preview URLs, custom domain routing, and release promotion/rollback.
- **Logs & monitoring:** Phased build logs, Edge Function logs, runtime instance status, and audit logs with automatic secret redaction.
- **Developer workflows:** Move seamlessly between AI chat and manual console editing on the same project.

## Adaptive Context Engine research

The experimental workflow narrows discovery to authorized operations and uses version checks for small edits. It has not been released. See the [19 December verification notes](./verification/ACE_EVIDENCE_2026-12-19.md).
