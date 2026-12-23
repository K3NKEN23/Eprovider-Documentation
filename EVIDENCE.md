# Evidence and limits

Last updated **2026-12-23**. Each row records the date of its own check. These are EProvider operator observations and sanitized supplementary checks. Some checks are reproducible without an account; none is an independent security audit or a guarantee that every tool, client, and project combination works.

| Capability | Verification method | Result | Verification scope | Date |
| --- | --- | --- | --- | --- |
| [Local apps using only the npm client](./QUICKSTART.md#local-apps-using-only-the-npm-client) | Two fresh isolated projects. A second signed-in SDK session checked the records before and after reconnection. | 4/4 Chromium runs passed, including automatic sync and authenticated reports. | Desktop and phone emulation. Before rollout the hosted API omitted permission for both tested local origins. | 2026-12-23 |
| [Project localhost permissions](./QUICKSTART.md#allow-a-local-browser-app) | Fresh staging projects checked owner access, wrong ports, expiry, mismatched credentials and revocation. Hosted checks used no credentials. | All four staging sync runs passed with explicit grants. After rollout the hosted API refused the four unapproved local read and edit preflights (403), allowed all four dashboard checks and required sign-in to manage grants (401). | Live sync with an approved origin and physical phone testing remain unverified. | 2026-12-23 |
| [Browser SDK on npm](./QUICKSTART.md#verification-on-23-december-2026) | Two fresh EProvider projects built with `@eprovider/client@0.2.0-alpha.1`. Both builds excluded the bundled SDK. | 4/4 Chromium runs passed. PostgreSQL kept the two original titles while offline, then showed exactly the edited and new records after automatic sync. Sign-in, conflict review, authenticated reports and account isolation passed. | Local Notepad and Task Manager on desktop and touch phone emulation. Hosted and physical device checks remain open. | 2026-12-23 |
| [Database recovery](./RECOVERY.md) | [Two isolated recovery drills and production archive checks](./verification/recovery-2026-12-23.json) | Both project roles could read their own records. Both cross-project reads were denied. A later source write survived recovery. Two production archives passed offline checks. | Synthetic staging restore. No production restore or cutover. | 2026-12-23 |
| [Template gallery](#template-verification) | Public demo entry and cover comparisons | 83 demo pages with matching titles and entry assets, 83 matching covers | Public HTTP checks. Selected flows received additional browser tests. | 2026-12-21 |
| [OUTFIELD](./QUICKSTART.md#start-with-outfield) | Two fresh staging projects and public demo checkout | Checked sign-in, stock reservations, order history, receipt retry and customer isolation in staging | Public demo uses sample data. No payment processed. | 2026-12-21 |
| [Task Manager quickstart](./RESEARCH.md#signed-in-browser-retest-on-the-deployed-site) | Fresh project, editor preview, [API results and deployed browser checks](./verification/task-manager-2026-12-19.json) | Six cross-account API operations returned zero rows. Private cards and report counts followed each user across tabs. The hosting audit passed 5/5 after the CSP fix. | One hostname, one browser, two signed-in test accounts. | 2026-12-19 |
| [Production MCP payloads](./verification/LOOKUP_2026-12-19.md) | Eight recorded project calls in four fresh chats and a matched local filesystem MCP reference | All four live answers correct. Root-only EProvider payloads fell from 8,897 to 3,322 tokens. The local reference used fewer tokens at both depths. | One task, explicit scope, no provider usage or cost figures | 2026-12-19 |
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

## Template verification

The 21 December 2026 release includes [83 gallery demos](./README.md#all-83-live-demos). OUTFIELD is the new storefront. The two design passes cover the other 82 demos and five developer starters. The empty workspace is separate.

| Check | Result and scope |
| --- | --- |
| Public gallery | Compared each public HTML title and referenced entry assets with the release, then compared the JPEG bytes for each versioned cover. The public delivery service can rewrite contact links, so these checks do not require byte-identical HTML. |
| First design pass | 27 demos received individual entrances. Ten generated scenes replaced duplicate photos. Five obsolete files were removed. All 27 local builds, type checks and test suites passed. Nineteen desktop covers changed after recapture. |
| Second design pass | 55 demos and five developer starters received 32 generated images and 28 SVG illustrations. All 60 built and passed type checks. The 56 available test suites passed. Four developer starters lacked a built-in suite. |
| Motion and layout | Desktop and phone browser tests covered normal and reduced motion. The last pass also checked narrow layouts at 360, 390, 820 and 1440 CSS pixels. These were emulated Chromium viewports. Physical devices and other browser engines remain outside this evidence. |
| Storefronts | Staging checked sample orders and selected fresh projects, including Coffee Shop, Cake Shop, Food Store and Shoe Store. Checks covered sign-up, order persistence and receipt functions on selected projects. This is not proof of every checkout on every host. |
| OUTFIELD | Two staging projects passed setup and preview. Tests exercised sign-up, order history after sign-in, access separation between customers, stock contention and retrying a failed receipt download without a second order. The public demo produced a sample receipt at 1440 and 390 pixels. |
| Console | Simulated desktop and mobile roles checked Simple and Advanced navigation and the restricted Compact option. These checks concern menu visibility. They do not independently audit authorization. |

To repeat the public check, open [OUTFIELD](https://app.eprovider.site/template-demos/commerce-outfield/) in a private window, select a size and follow **Add to bag → Demo checkout → Complete demo**. Check that the receipt says the order was simulated. Try another [gallery demo](./README.md#all-83-live-demos) with reduced motion enabled. For persistent customer data use the [separate project test](./QUICKSTART.md#start-with-outfield).

### Homepage release checks

Both [eprovider.site](https://eprovider.site/) and [app.eprovider.site](https://app.eprovider.site/) served the same homepage HTML, scripts and styles in the release check. We checked all seven demo links and cover images, canonical metadata, account redirects and the three most recent published entries. The first staged toolbar overran its row by six pixels. After correcting the margin we checked ten viewport widths from 320 to 1440 pixels. We repeated the preview switch, enlarged view, gallery expansion and sample checkout at desktop and phone widths on the released build. No real order was sent.

## OUTFIELD connection checks

During the December 2026 [setup recording](./CONNECT_AI.md#watch-the-walkthrough), we used a fresh unpublished OUTFIELD project. ChatGPT, Claude and Gemini each completed authorization for that single project. We checked the resulting grants. Gemini required a fresh link after the first one expired. The grants allowed writes across tool groups. Project creation, public key setup and applying migrations remained off. No assistant was asked to edit or deploy the store.

Grok saved the server address without a verified project grant. Microsoft Copilot web offered no custom source on that account. The Cursor, GitHub Copilot in VS Code and command-line chapters demonstrate configuration only. The earlier client exercises below used different projects and scopes.

The 1080p player passed desktop and mobile browser viewport checks, including seeking to the permissions chapter. [Chapter track](https://app.eprovider.site/guides/connect-v2/chapters.vtt) · [Captions](https://app.eprovider.site/guides/connect-v2/english.vtt)

## Coffee Shop and assistant checks

On 20 December a dependency audit of the Coffee Shop candidate reported zero advisories, down from two in the previous lockfile. This is a dated check of that dependency set. The preview inspector now recognizes Vite’s built-in `import.meta.env.BASE_URL`. Projects that explicitly require a server environment variable still need it configured.

A test customer placed a no-charge pickup order in Preview. On the deployed test shop, a return sign-in showed the saved order and its receipt check succeeded. This is a separate test from the sample storefront demos above.

In a read-only Coffee Shop exercise, ChatGPT identified build and menu details. Claude answered the three lookup questions using an existing connection and five successful operations appeared in project activity. The Gemini consent screen still included write access, so the read-only test stopped before granting access. Cursor hit an agent usage limit and the retry recorded no project read. These results describe those sessions only. [Setup and verification steps](./CONNECT_AI.md)

## Terminology

- **Built locally:** The feature or artifact exists in development.
- **Tested in isolation:** The named behavior was checked with disposable accounts or synthetic data outside production.
- **Observed in production:** The specific behavior was checked on the hosted service; any simulated inputs are noted.
- **Independently assessed:** Requires a separate third-party report with a defined scope. No such report is included here.
- **Not generally available / Planned:** Not open for general customer use.

## Adaptive Context Engine research

The [14 December baseline](./verification/MCP_TOKEN_BASELINE_2026-12-14.md) and the two anonymous reruns use distinct measurement scopes. Anonymous discovery returned 161 unique definitions. In synthetic tests 30 patches exceeded full writes. Adaptive selection avoided these size regressions with higher local latency. In a separate connected Codex session, reading the design and documentation guides succeeded. Results can vary by host and connection. See the [19 December verification notes](./verification/ACE_EVIDENCE_2026-12-19.md).
