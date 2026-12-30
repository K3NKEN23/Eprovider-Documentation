# Product history

Selected EProvider milestones, newest first. The dates below reflect the recorded release or verification, not necessarily when work started. This is a product history, not an internal changelog.

| Date | Milestone | What was verified |
| --- | --- | --- |
| 2026-12-30 | **[CodeMap and project history](./MCP_TOOLS.md#tracing-code-and-history).** Added caller traces, database links, source checks and history lookups. | [Three OUTFIELD chats](./verification/CODEMAP_2026-12-30.md) found the correct caller with 6 full-file reads in total after the update. The provider token comparison remains unverified. |
| 2026-12-23 | **[Browser SDK on npm](./QUICKSTART.md#install-the-browser-sdk).** Released `@eprovider/client@0.2.0-alpha.1` under the `alpha` tag. | A fresh public install matched the reviewed archive and passed all 16 SDK tests. [Four Chromium runs](./QUICKSTART.md#verification-on-23-december-2026) passed with the published package in isolated Notepad and Task Manager projects on desktop and an emulated phone. |
| 2026-12-21 | **[OUTFIELD and the gallery](./README.md#all-83-live-demos).** New full-stack store, 82 other refreshed demos and five updated developer starters. | [Public checks and separate staging tests](./EVIDENCE.md#template-verification) covered the demo, account access, stock and receipts. |
| 2026-12-21 | **[Console navigation](./CAPABILITIES.md#choosing-your-project-view).** Simple groups twelve shortcuts. Advanced keeps technical tools. | Desktop and mobile checks used simulated roles for the Compact beta. |
| 2026-12-20 | **[Hosting checks](./HOSTING.md) and [assistant setup](./CONNECT_AI.md).** | The hosting report distinguishes enforced rules from observation. The client guide explains consent and usage reporting. |
| 2026-12-19 | **[Task Manager tutorial](./QUICKSTART.md) and [AI activity](./RESEARCH.md).** | Checked two application users and measured selected client calls. Provider billing remained unknown. |
| 2026-11-30 | **Browser SDK alpha.** Built a TypeScript client and React Notes starter for app sign-in, private data, and Edge Function calls. | **Isolated:** two test users managed private notes in separate browser sessions and invoked an authenticated function. Hosted preview verification and npm publication were pending at that checkpoint. |
| 2026-11-29 | **New-user walkthroughs.** Added a welcome and project-selector tour, plus first-visit guidance in the console. Guide Me can replay a tour. | **Live frontend, simulated account data:** checked the deployed interface at desktop and mobile widths. Tour progress stays in the current browser. |
| 2026-11-29 | **Project creation with AI.** Moved Connect AI to the project selector. An empty account gets guidance to create a project before using project tools. The consent screen explains reviewed creation and the separately authorized direct-create option. Existing grants are not silently upgraded. | **Live:** verified the reviewed first-project flow in ChatGPT. A manual tools refresh was needed; the existing connection was retained. **Isolated:** verified direct creation under the new consent option. |
| 2026-11-29 | **Crawlable public docs.** Published Quickstart, MCP, Architecture, Security, and Deployment guides with canonical URLs. | **Live:** checked the raw HTML and docs sitemap; Search Console reported successful sitemap processing. This does not establish search indexing. |
| 2026-11-27 | **MCP catalog revisions.** Added a public revision signal and an AI Setup check so users can tell when a connector's tool list may be stale. | **Live:** checked the public revision and tool list. Connector refresh behavior varies by client; there is no promise of automatic refresh. |
| 2026-11-27 | **Read-only cross-project sharing pilot.** Ran and closed a limited pilot using synthetic data. | **Live pilot:** verified an approved read and that access stopped after revocation. This was not a general release. |
| 2026-11-26 | **Safer defaults for AI-built backends.** Guided new managed backends toward Edge Functions and Secret Cloud rather than credentials in source. | **Isolated:** verified the deployment checks and a successful function invocation after Secret Cloud setup. Existing backends were left alone. |
| 2026-11-25 | **Clearer deployment reports.** Separated permission to proceed from proof that a build or test ran, and improved deployment summaries. | **Live:** checked read-only OAuth reports for a successful deployment and for pending verification. |

### MCP catalog milestones

| Date | Count observed | How it was measured |
| --- | ---: | --- |
| 2026-11-25 | 150 | Authenticated discovery with an approved OAuth grant |
| 2026-11-26 | 151 | Authenticated discovery with an approved OAuth grant |
| 2026-11-29 | 152 | Anonymous discovery after project-creation tooling was added |
| 2026-11-29 | 153 | Anonymous discovery after first-project status guidance was added |
| 2026-11-30 | 153 | Anonymous verifier matched the November 29 snapshot |
| 2026-11-30 | 155 | Updated public snapshot after two more tools appeared |
| 2026-12-19 | 161 | Verified anonymous names, advisory hints and revision against the public endpoints |

These are historical observations, not a version numbering scheme or one connection's permissions over time. Anonymous and authenticated discovery need not show the same tools. See [evidence and limits](./EVIDENCE.md) and the [current public revision](https://supa.eprovider.site/mcp/catalog).
