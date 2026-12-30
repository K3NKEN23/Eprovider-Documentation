# Progress and roadmap

Last updated **2026-12-30**. The dates describe observed releases and checks. Future work has no promised delivery date.

| Area | Status | Next proof point |
| --- | --- | --- |
| CodeMap and project history | **Live for eligible connections.** [OUTFIELD browser checks](./verification/CODEMAP_2026-12-30.md) covered ChatGPT, Claude and Gemini. | Verify matched provider totals in the original clients with CodeMap off and on. Cursor remains unverified. |
| Template showcase | **Live.** [OUTFIELD and six more homepage examples](https://eprovider.site/#outfield) lead to [83 gallery demos](./README.md#all-83-live-demos). | Keep project provisioning checks separate from [public demo checks](./EVIDENCE.md#template-verification). |
| Console navigation | **Live.** [Simple and Advanced](./CAPABILITIES.md#choosing-your-project-view) are available. Compact remains in admin beta. | Check the beta with more first-time users before any wider rollout. |
| Public guides | **Live.** The public docs index highlights five guides. The [template directory](https://app.eprovider.site/eproviderdocu/resources/templates) and [video chapters](./CONNECT_AI.md#watch-the-walkthrough) are also public. | Track indexing and canonical selection separately from availability and sitemap processing. |
| Console onboarding | **Live.** Welcome, first-visit walkthroughs, and manual Guide Me replay are available. | Observe someone new complete the flow on desktop and mobile without assistance. The release smoke used simulated account data. |
| MCP catalog and project setup | **Live.** Public revisions, [Connect with AI](https://app.eprovider.site/connect-ai), and explicit authorization for project creation. | Repeat [fresh authorizations](./EVIDENCE.md#outfield-connection-checks) separately from existing-connection reads. See the [client checks](./EVIDENCE.md#coffee-shop-and-assistant-checks). |
| Direct project creation | **Released; integration tested in isolation.** Requires separate owner consent; reviewed creation remains available. | Repeat the full flow on a disposable hosted account, including access scope and revocation. |
| Deployment and test evidence | **Live reporting; gated execution.** Readiness distinguishes a release allowed to proceed from a verified result. | Verify trusted execution end to end for the exact release being promoted. A preview is not production verification. |
| Browser SDK and offline starters | **[Public npm alpha](./QUICKSTART.md#install-the-browser-sdk).** New [Notepad and Task Manager projects](./QUICKSTART.md#work-offline-in-notepad-and-task-manager) include offline edits and sync. The [npm build passed four browser checks](./QUICKSTART.md#verification-on-23-december-2026) on isolated services using desktop Chromium and touch phone emulation. The [four live sync checks](./QUICKSTART.md#live-sync-with-private-projects) also passed with local builds and private hosted projects. | Verify physical phone behavior and a hosted two-user project before a wider SDK release. |
| Cross-project sharing | **Limited pilot completed; not generally enabled at this checkpoint.** | Before widening access, verify role and plan boundaries, revocation, monitoring, and rollback for the broader scope. |
| Developer CLI | **Planned.** | Define login, project selection, and preview commands; validate them against a disposable environment before offering them as supported. |

Read [Product history](./HISTORY.md) for dated milestones and [Evidence and limits](./EVIDENCE.md) for the difference between a live observation and an isolated test.

## Adaptive Context Engine research

Narrower reads and CodeMap have separate production checks. The [30 December provider audit](./verification/CODEMAP_2026-12-30.md#provider-token-audit) found no matched totals. See the [19 December verification notes](./verification/ACE_EVIDENCE_2026-12-19.md) for earlier experiments.
