# Research and verification

[Start building](./QUICKSTART.md) · [Run the checks](./verification/README.md) · [Evidence boundaries](./EVIDENCE.md)

## Tracing checkout in OUTFIELD

A [separate CodeMap V2 and ACE V2 trial](./verification/CODEMAP_2026-12-30.md#codemap-v2-and-ace-v2-pilot) added parameter names to the question. ChatGPT went from two full reads to zero. Gemini and [Claude](./verification/CODEMAP_2026-12-30.md#claude-on-31-december) each went from one to zero. All six answers met all four checks. Claude used a connection check and discovery in the trial. Individual lookups were slower in staging. The trial ended, and all three clients’ provider totals remain unknown.

In the [30 December browser comparison](./verification/CODEMAP_2026-12-30.md), ChatGPT, Claude and Gemini each found the right checkout caller and database routine in fresh chats. Full-file reads fell from 27 to 6. Serialized MCP arguments and results fell from 105,947 to 32,418 tokens across the three clients. **Hosted token savings remain unknown.**

ChatGPT first read more files than before. It chose CodeMap after refreshing its tool list. Claude requested a trace and read three files. Gemini received a trace through discovery and also read three files. Cursor remains unverified. The report keeps the original run, first trial and final retest separate.

The [provider token audit](./verification/CODEMAP_2026-12-30.md#provider-token-audit) found zero matched on/off pairs. The earlier clients already had access to CodeMap. None supplied provider usage totals for this task.

In a separate local experiment, discovery with CodeMap took 3,646 total model tokens over 13 definition questions. Four-file search took 8,131 and a search given the correct file took 3,614. The choice of baseline changed the direction of the result. [Per-question counts and exact answers](./verification/codemap-2026-12-30.json)

## MCP payloads in production

ChatGPT and Claude both found the Cake Shop build command, `vite build`, in two EProvider calls. The default lookup now lists only the root. Its payload dropped from **8,897 tokens to 1,359 in ChatGPT and 2,669 in Claude**. Both clients repeated their results after rollout.

[![Cake Shop MCP payloads before and after. With the same root scope, ChatGPT used 59.0% fewer tokens and Claude used 19.5% fewer.](./verification/reads-2026-12-19.svg)](./verification/READS_2026-12-19.md)

With depth fixed at one, EProvider used 1,363 tokens in ChatGPT and 2,673 in Claude. A separate local filesystem MCP run used 2,173. Claude needs a text copy of the file. These counts measure serialized arguments and results. Provider token usage and costs remain unknown.

[Read the live results and limitations](./verification/READS_2026-12-19.md) · [Original benchmark](./verification/LOOKUP_2026-12-19.md) · [What AI activity records](./verification/CHECKS_2026-12-19.md#what-can-a-project-owner-measure)

## Adaptive Context Engine research

How much source does an assistant need? We compared a standard full-file MCP read with a targeted EProvider ACE read on isolated projects. Both used the same local model and synthetic tasks.

[![Local lookup benchmark. Full files used 8,340 tokens and matching lines used 1,160. Both scored 16 of 16.](./verification/context-2026-12-19.svg)](./verification/CONTEXT_2026-12-19.md)

For **TypeScript edits**, targeted context used **80.3% fewer local model tokens**. Both strategies passed 8 of 16 attempts, with different failures. The lookup test also had a slower median model call with targeted context. These experiments do not measure hosted assistant bills or establish coding quality.

[Both charts and reproduction steps](./verification/CONTEXT_2026-12-19.md) · [Project activity and security checks](./verification/CHECKS_2026-12-19.md) · [Earlier payload benchmarks](./verification/ACE_EVIDENCE_2026-12-19.md)

## Task Manager on the live platform

On 19 December 2026 we followed the [Task Manager quickstart](./QUICKSTART.md) with a new template project. The database connected, the template tests passed and the authenticated `task-summary` function was ready. We saved the **Launch Board** heading and checked it in the editor preview.

**Live API.** The [published check](./verification/task-manager.mjs) made 19 requests. We added 13 requests to check both directions of account isolation and the function’s handling of missing authentication and invalid input. The [32 recorded results](./verification/task-manager-2026-12-19.json) include expected rejections. Account labels A and B stand for two test users in the same project.

| Check | Observed result |
| --- | --- |
| Sign up and sign in | Both registrations and A’s login returned 200. The current-user request identified A with an app token and returned 401 with the project key alone. |
| Create, read, update and delete | A created one task (201), read it (200) and moved it from Backlog to Done (200). B created a separate task in In progress. Each owner deleted their own task and confirmed an empty result. |
| Account isolation | Reading, editing and deleting the other user’s task returned 200 with **zero rows** in both directions. Each owner read back the original status before cleanup. A’s title also stayed unchanged. |
| Edge Function | The function summarized the supplied rows correctly. A saw one completed task, B saw one open task and both saw zero overdue. Missing credentials and a project key alone each returned 403. Malformed `rows` with a valid login returned 400. |
| Session lifecycle | Refresh rotated the token. Reusing the old token returned 401. All three logouts returned 200 and refreshing the logged-out session returned 401. |

**Editor preview.** With a separate pair of test accounts, we submitted a task with the keyboard, changed its status to Done and reloaded. The saved status and one completed task appeared in the report. The second account started with an empty board. After adding a different task there, we signed back in as the first user and saw only the first task.

**Build and deployment.** Both template tests, TypeScript checking and the Vite production build passed on an isolated copy of the saved source. We checked that the source and lockfile still matched before publishing. EProvider marked the first deployment live after a 44-second build. In Brave, the public site showed the new heading and sign-in form on first load and reload. The HTML, JavaScript and CSS each returned 200. The first hosting audit reported four passes, one response-header warning and zero failures.

**Post-release API test.** We matched the public bundle’s client configuration to the tested project. In Node.js we ran the template’s TypeScript API client with the live site’s origin and two new synthetic accounts. Both signed in, created tasks and read back only their own row. The first user moved a task to Done. Each report matched its input. Both owners removed their test rows and confirmed empty boards. All four signup and login sessions were logged out. The [release record](./verification/task-manager-2026-12-19.json) lists 21 requests and eight cross-origin preflights separately from the original 32 requests.

### Signed-in browser retest on the deployed site

**19 December 2026, UTC.** We added an enforcing `Content-Security-Policy` response header to Launch Board’s hostname. The same deployed JavaScript and CSS remained in use. Direct HTTP checks confirmed the expected policy on the home page (GET and HEAD), the index document and a client-side route. Preview Studio recorded **5 passes, 0 warnings and 0 failures**. The original warning remains in the [dated record](./verification/task-manager-2026-12-19.json) for comparison.

We registered two new synthetic users in separate tabs of the Codex built-in browser, signed them out and signed them back in on the public site. Each started with an empty board. A submitted a task with Enter. B’s board stayed empty after a reload. B then added a different task using the button.

| Signed-in user | Only visible card after reload | Report after reload | After signing in on the opposite tab |
| --- | --- | --- | --- |
| A | Done | 0 overdue, 0 open, 1 completed | Same card and counts |
| B | In progress | 0 overdue, 1 open, 0 completed | Same card and counts |

One automated wait timed out during the swap. We inspected the two tabs by their identities, reloaded both and repeated the card and report checks successfully. Deleting A’s task left B’s card intact. After B deleted their task, both boards were empty on reload. Both users signed out and stayed signed out after reload. The browser captured no console warnings or errors in either test tab.

**Scope.** This covers one deployed hostname, two tabs in one browser and one Edge Function. The report summarizes supplied rows. The separate database tests above check which rows each account could access. The hosting audit checks header presence. It does not assess every policy directive or certify other deployments.

## Documentation checks

The [Task Manager check](./verification/task-manager.mjs) passed in an isolated instance with a fresh template project on 2026-12-19. The first run rejected a stale field with PGRST204. The corrected example uses `status` and sends `rows` to the report. The rerun checked signup, login, current user (200 with an app token and 401 with the key alone), private task creation, read, edit, summary, deletion, refresh rotation and logout. A second account received empty results when reading and editing the owner’s task. The owner’s title stayed unchanged.

This used the application services directly on an isolated test network. It did not test a customer project, browser navigation, public ingress or a new public deployment of the task board. [The API description](./API.md) covers that walkthrough. The [MCP examples](./MCP_EXAMPLES.md) are schema checks. They do not execute function changes or verify a particular account’s permissions.

A second fresh, isolated project ran the five JavaScript snippets extracted from the quickstart in order. They passed with transport directed to the isolated services.

**Hosted checks on 2026-12-19.** The [public docs sitemap](https://app.eprovider.site/sitemap.xml) listed the docs home and 102 articles. A comparison of the public HTML against the release found one CDN rewrite of an example email address. After switching that static example to a placeholder, all 102 article bodies and canonical URLs matched. This checks initial HTML. It cannot establish which pages a search engine has indexed.

The [schema check](./verification/check-examples.mjs) matched 12 rendered requests to the public catalog of 161 tools and rejected six invalid inputs. Ten tutorial operations matched the public route catalog. The generated specification passed OpenAPI 3.0.3 validation with Swagger Parser 12.1.0. These checks do not measure latency, uptime or provider token savings.

**Recheck on 31 December 2026.** During a separate availability check, public discovery briefly listed 161 tools and omitted CodeMap. The hosted example check also failed during that window. After service resumed, the [catalog verifier](./verification/verify-mcp-catalog.mjs) confirmed 165 names and unchanged read-only hints. We refreshed the revision in [tools.json](./tools.json) and checked the supported views and design goals. All 12 examples matched the live schemas and both hosted guides again. The earlier [V2 trial](./verification/CODEMAP_2026-12-30.md#codemap-v2-and-ace-v2-pilot) had already ended.

**Recheck on 30 December 2026.** The [live catalog](https://supa.eprovider.site/mcp/catalog) matched the reviewed snapshot of 165 tools, including names, read-only hints and revision. The same 12 examples passed and all six invalid inputs were rejected. Ten tutorial operations matched the public route catalog. These checks compare schemas and examples without executing the tools.

## Evidence still needed

First-party checks do not establish independent developer reproducibility, independent security assurance, long-term availability or recovery objectives. The [public status page](https://eprovider.site/status) reports sampled availability since 23 December 2026. See [coverage and gaps](./STATUS.md). The [database recovery exercises](./RECOVERY.md) on 23 December 2026 used two synthetic projects. Production checks covered encrypted archives. Independent assessment and a representative production-scale restore remain outstanding. Before relying on a recovery target, request the scope, dates, failure conditions, measured recovery time and data loss from a representative restore test. See [audit scope](./AUDIT_SCOPE.md).
