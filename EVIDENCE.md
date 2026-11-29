# Evidence and limits

Last reviewed: **2026-11-30**. These are EProvider operator observations and sanitized supplementary checks. Some checks are reproducible without an account; none is an independent security audit or a guarantee that every tool, client, and project combination works.

| Capability | Verification method | Result | Verification scope | Date |
| --- | --- | --- | --- | --- |
| Public documentation reachability | HTTP GET + canonical tag check against [live sitemap](https://app.eprovider.site/sitemap.xml) | Passed (HTTP 200) | Five public guides and docs index; does not prove search indexing or ranking | 2026-11-30 |
| Public MCP discovery | [Anonymous catalog verifier](./verification/README.md) vs. [`tools.json`](./tools.json) | Passed (155 names & hints matched) | Advertised anonymous metadata only; does not prove account execution or authorization | 2026-11-30 |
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
