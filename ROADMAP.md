# Progress and roadmap

Last updated **2026-12-19**. These are product milestones, not commitments to ship on a particular date.

| Area | Status | Next proof point |
| --- | --- | --- |
| Template showcase | **Live.** Six [examples](https://eprovider.site/#templates) can be tried before signup. | Track project setup separately from public demo availability. |
| Public guides | **Live.** Five guides and the docs index are available without signing in. | Track indexing and canonical selection separately from availability and sitemap processing. |
| Console onboarding | **Live.** Welcome, first-visit walkthroughs, and manual Guide Me replay are available. | Observe someone new complete the flow on desktop and mobile without assistance. The release smoke used simulated account data. |
| MCP catalog and project setup | **Live.** Public revisions, [Connect with AI](https://app.eprovider.site/connect-ai), and explicit authorization for project creation. | Verify discovery and same-connection project access independently in Claude and Gemini. ChatGPT's reviewed flow was checked with a manual tools refresh. |
| Direct project creation | **Released; integration tested in isolation.** Requires separate owner consent; reviewed creation remains available. | Repeat the full flow on a disposable hosted account, including access scope and revocation. |
| Deployment and test evidence | **Live reporting; gated execution.** Readiness distinguishes a release allowed to proceed from a verified result. | Verify trusted execution end to end for the exact release being promoted. A preview is not production verification. |
| Browser SDK and Notes starter | **Local alpha.** Private notes and authenticated Edge Functions passed in an isolated two-user browser test. | Repeat the same test on an approved hosted preview with two disposable users before considering an npm beta. |
| Cross-project sharing | **Limited pilot completed; not generally enabled at this checkpoint.** | Before widening access, verify role and plan boundaries, revocation, monitoring, and rollback for the broader scope. |
| Developer CLI | **Planned.** | Define login, project selection, and preview commands; validate them against a disposable environment before offering them as supported. |

Read [Product history](./HISTORY.md) for dated milestones and [Evidence and limits](./EVIDENCE.md) for the difference between a live observation and an isolated test.

## Adaptive Context Engine research

Next steps include matched provider trials, client refresh checks and verification on disposable projects. See the [19 December verification notes](./verification/ACE_EVIDENCE_2026-12-19.md).
