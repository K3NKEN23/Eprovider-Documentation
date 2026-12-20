# Changelog

Notable public repository updates and user-facing platform milestones.

## 2026-12-20

- Added [client setup and a read-only first prompt](./CONNECT_AI.md), including how to check AI activity and interpret missing provider usage.
- Published [hosting checks](./HOSTING.md) for a group of 37 sites. Four more moved to strict enforcement. The remaining 15 retain report-only checks for the stricter rules.
- Documented linked session handling in three example projects, task date synchronization and a fix for forum profile creation.

## 2026-12-19

- Resolved Launch Board’s missing Content-Security-Policy header. [The deployed browser retest](./RESEARCH.md#signed-in-browser-retest-on-the-deployed-site) verified two users’ private task lists and reports after reloads and an account swap. Preview Studio passed all five checks.
- Verified and deployed the [Task Manager tutorial on a fresh live project](./RESEARCH.md#task-manager-on-the-live-platform). Published [separate API results before and after release](./verification/task-manager-2026-12-19.json) covering authentication, task changes, two-way user isolation and the report function. The report distinguishes preview, build and public browser checks.
- Aligned the hosted and GitHub [Task Manager quickstart](./QUICKSTART.md), including a repeatable two-account isolation check, [API reference](./API.md), [OpenAPI file](./openapi.json) and [troubleshooting](./TROUBLESHOOTING.md).
- Corrected [MCP examples](./MCP_EXAMPLES.md) and current-user authentication. Added live schema checks, public guide snapshots and expanded sitemap coverage. Moved benchmark detail to [Research and verification](./RESEARCH.md).

- Rolled out compact workspace reads for ChatGPT and Claude across projects. Ordinary root listings start at depth one. Full mode preserves the previous behavior. The [Cake Shop retest](./verification/READS_2026-12-19.md) records the initial Claude incompatibility, the correction, and both post-rollout checks.

- Verified AI activity in production with ChatGPT and Claude. The [matched lookup report](./verification/LOOKUP_2026-12-19.md) compares both tree depths with a separate local filesystem MCP server and includes per-call counts, a graph and a replay script. Direct clients supplied no billing data.

- Updated the hosted [catalog snapshot](./tools.json) after 21 read-only hints changed. The 161 tool names stayed the same. Documented optional companion guides and native OAuth discovery.
- Added [client and access checks](./verification/CHECKS_2026-12-19.md), including Claude's tool refresh, the Cursor quota limit and a scoped activity fix verified in isolation.
- Published [two local inference comparisons](./verification/CONTEXT_2026-12-19.md) with all 64 attempts, both charts, failed edits and offline checks. Hosted cost savings remain unverified.

- Released `hallmark` and `ui-ux-pro-max` and updated seven design guides. The [hosted catalog](./tools.json) now advertises 14 guide names through the existing reader. Its revision changed while all 161 tool names and read-only hints stayed the same. See [task examples](./MCP_TOOLS.md#design-guides) and [verification scope](./EVIDENCE.md).
- Added [six live template demos](./QUICKSTART.md) and a Task Manager walkthrough covering project creation, optional ChatGPT setup, preview and deployment.
- Verified [161 public MCP tools](./tools.json), up from 155. The [tool guide](./MCP_TOOLS.md) now covers guide discovery and retrieval, GitHub pull, push and sync, and public key setup. No existing names or read-only hints changed.
- Added the [19 December verification notes](./verification/ACE_EVIDENCE_2026-12-19.md), the [original benchmark](./verification/MCP_TOKEN_BASELINE_2026-12-14.md), an independent mixed fixture, an adaptive byte comparison and CI checks.

## 2026-11-30
- Updated public catalog snapshot (`tools.json`) and [MCP_TOOLS.md](./MCP_TOOLS.md) to **155 tools** after live catalog verification (`documentation_read`, `get_mcp_connection_status` added; `list_secrets` read-only hint updated).
- Hardened public transparency repository: removed internal source excerpts and moved public catalog verification to [`verification/`](./verification/README.md) with synthetic fixture tests.
- Added [QUICKSTART.md](./QUICKSTART.md), [CAPABILITIES.md](./CAPABILITIES.md), [FAQ.md](./FAQ.md), [CONTRIBUTING.md](./CONTRIBUTING.md), and [CHANGELOG.md](./CHANGELOG.md).
- Added [limited ChatGPT MCP verification record (2026-11-30)](./verification/MCP_VERIFICATION_2026-11-30.md) to [EVIDENCE.md](./EVIDENCE.md).
- Added repository allowlist validation, relative-link checking, JSON validation, and secret scanning workflows.

## 2026-11-29
- Published public catalog snapshot (`tools.json`, 153 tools) and initial transparency documentation.
- Added console onboarding tours, Guide Me replay, and Project Selector AI connection flow.
