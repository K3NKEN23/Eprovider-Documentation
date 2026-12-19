# Evidence and limits

Last updated **2026-12-19**. Each row records the date of its own check. These are EProvider operator observations and sanitized supplementary checks. Some checks are reproducible without an account; none is an independent security audit or a guarantee that every tool, client, and project combination works.

| Capability | Verification method | Result | Verification scope | Date |
| --- | --- | --- | --- | --- |
| [Token measurements](./verification/CONTEXT_2026-12-19.md) | Isolated projects and 64 local model calls | Targeted context reduced total tokens 86.1% for lookups and 80.3% for edits. Both edit paths passed 8/16 on different cases. | Synthetic tasks, no hosted token or cost data | 2026-12-19 |
| [Project activity](./verification/CHECKS_2026-12-19.md#what-can-a-project-owner-measure) | Candidate build with separate synthetic owners | Measured 16/16 events. A scoped connection stayed grouped after refresh. The other owner could not view the history. | Local payload counts and a separate synthetic provider test | 2026-12-19 |
| [Access controls](./verification/CHECKS_2026-12-19.md#what-did-the-access-checks-show) | Hosted discovery and isolated scoped grants | Both isolated builds denied out-of-grant access and stopped access after revocation. | Operator checks only | 2026-12-19 |
| [Hosted storefront trials](./verification/CHECKS_2026-12-19.md) | Three tasks per client on one test project | ChatGPT 3/3 and Claude 3/3 after refresh. Cursor authenticated but the agent was quota-limited. | Retrieval evidence, with a documented answer error | 2026-12-19 |
| [Design guide discovery](./MCP_TOOLS.md#design-guides) | Hosted initialization, tool list and catalog revision after rollout | 14 guide names, six specialist hints, 161 tools and 21 updated read-only hints in the latest snapshot. An anonymous guide read returned HTTP 401. | The public schema identifies available names. An individual connection can expose fewer tools. | 2026-12-19 |
| Design guide retrieval | Two fresh projects in isolated staging, one per build | All 14 guides matched their resource bodies and revisions on both builds. List-only reads were denied and unauthenticated reads returned HTTP 401. | Synthetic projects and temporary credentials. No hosted customer access tested. | 2026-12-19 |
| Selective guide matching | ACE staging, 14 plain-language requests | The first guide matched the expected guide in all 14 cases. Summary mode, revision reuse and a restricted connection were checked. | Server-side matching only. See the separate hosted client checks below. | 2026-12-19 |
| Earlier local-brief trials in ChatGPT and Claude | Same dashboard brief based on a fresh local Cake Shop starter, no guide named | Both selected `ui-ux-pro-max`. Claude showed the matching revision in its tool output. ChatGPT reported the matching revision after [refreshing tools](./MCP_TOOLS.md#check-your-connection). Before refresh, it fell back to `impeccable`. | Live clients using the hosted MCP service. No hosted starter workspace, source edits, or Cursor result verified. | 2026-12-19 |
| New landing page planning | Local starter brief in fresh chats | ChatGPT reported `hallmark` with a matching revision after refresh. Claude's request to read a workspace was declined because the starter was local. | Claude selection unverified on this task. These observations do not guarantee any client will always choose a particular guide. | 2026-12-19 |
| Public MCP discovery | [Anonymous verifier](./verification/README.md) against [tools.json](./tools.json) | 161 distinct names with matching hints and revision | Discovery only. No project operations or provider token measurements. | 2026-12-19 |
| Public template demos | [Six homepage links](https://eprovider.site/#templates) in clean desktop and phone browser sessions | Opened all six and used a filter, product view or form in each | Sample data only. No signup, ordering, project provisioning or deployment tested by this check. | 2026-12-19 |
| Public documentation reachability | HTTP GET + canonical tag check against [live sitemap](https://app.eprovider.site/sitemap.xml) | Passed (HTTP 200) | Five public guides and docs index; does not prove search indexing or ranking | 2026-11-30 |
| Public MCP discovery | [Anonymous catalog verifier](./verification/README.md) vs. the November snapshot | Passed (155 names & hints matched) | Advertised anonymous metadata only; does not prove account execution or authorization | 2026-11-30 |
| Connected MCP multi-project check | Limited authorized assessment (86 unique tools across 3 authorized projects) | Completed with follow-up hardening | Functional & boundary verification across authorized projects; not a complete independent security audit | 2026-11-30 |
| Connected ChatGPT MCP inventory & smoke checks | [Limited verification report](./verification/MCP_VERIFICATION_2026-11-30.md) ([JSON](./verification/mcp-verification-2026-11-30.json)) | Passed (153 names matched; 2 read-only calls) | Names-only catalog match + 2 read-only calls (`get_project_setup_status`, `get_current_project`); 151 tools not invoked | 2026-11-30 |
| AI project onboarding (reviewed flow) | Controlled account test in ChatGPT | Passed with manual tools refresh | Disposable account requested a project, owner approved, ChatGPT read project name & table count; not tested across all clients | 2026-11-29 |
| Console onboarding UI | Browser checks with simulated account data | Passed at tested desktop & mobile widths | Deployed console welcome, first visits, navigation, and Guide Me replay; does not test real signup | 2026-11-29 |
| Application authentication & private data (SDK alpha) | Isolated two-user functional test | Passed in local stack | Two synthetic app users managed private notes and invoked an authenticated Edge Function; cross-user writes and anonymous calls denied. Not yet verified on hosted preview | 2026-11-30 |
| Scoped cross-project sharing pilot | Live pilot with synthetic data | Passed, then closed | One approved read succeeded and was denied after revocation; not generally available | 2026-11-27 |

## Terminology

- **Built locally:** The feature or artifact exists in development.
- **Tested in isolation:** The named behavior was checked with disposable accounts or synthetic data outside production.
- **Observed in production:** The specific behavior was checked on the hosted service; any simulated inputs are noted.
- **Independently assessed:** Requires a separate third-party report with a defined scope. No such report is included here.
- **Not generally available / Planned:** Not open for general customer use.

## Adaptive Context Engine research

The [14 December baseline](./verification/MCP_TOKEN_BASELINE_2026-12-14.md) and the two anonymous reruns use distinct measurement scopes. Anonymous discovery returned 161 unique definitions. In synthetic tests 30 patches exceeded full writes. Adaptive selection avoided these size regressions with higher local latency. In a separate connected Codex session, reading the design and documentation guides succeeded. Results can vary by host and connection. See the [19 December verification notes](./verification/ACE_EVIDENCE_2026-12-19.md).
