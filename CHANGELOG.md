# Changelog

Notable public repository updates and user-facing platform milestones.

## Latest published announcements

<!-- sync:updates -->
- 2026-12-22 · [Meet OUTFIELD and explore 82 redesigned templates](https://app.eprovider.site/updates)
- 2026-12-09 · [A better Updates page and built-in AI guidance](https://app.eprovider.site/updates)
- 2026-12-09 · [ChatGPT can find the right guidance during a website build](https://app.eprovider.site/updates)
<!-- /sync:updates -->

[Open the full archive](https://app.eprovider.site/updates). This list follows the public feed. The dated entries below describe documentation and product milestones separately.

## Shipped MCP improvements

<!-- sync:mcp-changes -->
- 2026-12-31 · **Ask how many read-only tools need no inputs.** Eligible assistants now receive a tool access summary through ordinary catalog reads.
- 2026-12-31 · **Count tools by access and required fields.** Use the existing `discover_tools` search for a tool inventory or input summary.
- 2026-12-31 · **Review actions before making changes.** Six existing reads can return permission-specific information under `permission_ops`.
- 2026-12-31 · **Check what your current connection can see.** Read the current project catalog and available guide revisions through existing tools.
<!-- /sync:mcp-changes -->

[Using these reads](./MCP_TOOLS.md#updates-for-existing-connections) · [Browser results and limitations](./verification/README.md#automatic-tool-access-checks)

## 2026-12-31 · Claude browser comparison

Added the [Claude pair](./verification/CODEMAP_2026-12-30.md#claude-on-31-december) and offline checks. Both answers passed all four criteria in two calls each. The measured MCP payload count fell from 3,362 to 1,451. No provider totals were available for any client. The original service was restored and general deployment remains on hold.

## 2026-12-31 · EProvider display name

The dashboard, sign-in and permission screens, pricing, hosted guides, email templates and PDF exports now use **EProvider** consistently. Existing links and integrations keep working. Keep the package name [`@eprovider/client`](./QUICKSTART.md#install-the-browser-sdk), the MCP endpoint `https://supa.eprovider.site/mcp` and the spelling of existing project paths unchanged.

## 2026-12-31 · Gemini browser comparison

Added [Gemini results](./verification/CODEMAP_2026-12-30.md#gemini-on-31-december) to the OUTFIELD Guide trial. Gemini answered correctly twice. Both chats used two calls. Measured tool traffic fell by 76.2%. Provider usage totals were unavailable. The original service was restored after testing.

## 2026-12-30 · Usage and availability review

Added [CodeMap V2 and ACE V2 trial evidence](./verification/CODEMAP_2026-12-30.md#codemap-v2-and-ace-v2-pilot). A single ChatGPT pair answered the same checkout question in four calls and one call respectively. The temporary trial ended with the original service restored. The report includes slower signature lookups in staging and leaves provider savings unknown.

The [provider token audit](./verification/CODEMAP_2026-12-30.md#provider-token-audit) records missing measurements for the three original chat clients. The earlier browser run had CodeMap available. The report keeps the measured drop in MCP traffic separate from unverified model-token savings.

The [capability overview](./CAPABILITIES.md#hosted-feature-availability) now includes the current limits on hosted operations. The public catalog matched 165 tools, and the release checks matched 83 demos, 13 walkthrough chapters and three published announcements.

## 2026-12-30 · CodeMap navigation update

Caller lookups can include database links and check the reported lines against saved code. Eligible assistants receive guidance to reuse a trace before opening whole files. [Read the MCP guide](https://app.eprovider.site/eproviderdocu/reference/mcp-tools)

In the [three-client OUTFIELD retest](./verification/CODEMAP_2026-12-30.md), project calls fell from 42 to 13 and full-file reads fell from 27 to 6. The report includes the first ChatGPT regression, the tool refresh and the limits of the payload measurements.

## 2026-12-30 · CodeMap and project history

Ask where a function is defined, who calls it or which saved lines changed. The [reviewed catalog](./MCP_TOOLS.md#tracing-code-and-history) now covers 165 tools including discovery, CodeMap, workspace history and linked GitHub file history.

The [OUTFIELD report](./verification/CODEMAP_2026-12-30.md) records which clients chose CodeMap and separates their activity from local model token counts. It includes the cases where discovery used more tokens than searching one known file.

## 2026-12-23 · Browser SDK alpha on npm

[Install the SDK](./QUICKSTART.md#install-the-browser-sdk) with `npm install --save-exact @eprovider/client@alpha`. Version [0.2.0-alpha.1](https://www.npmjs.com/package/@eprovider/client/v/0.2.0-alpha.1) includes TypeScript declarations, project sign-in, database access, offline sync and Edge Function calls. Notepad and Task Manager already bundle the client.

[All four browser checks](./QUICKSTART.md#verification-on-23-december-2026) passed with the published npm package in fresh, isolated projects. Desktop Chromium and touch phone emulation covered sign-in, offline reload, automatic sync, conflict review and account isolation.

## 2026-12-23 · Offline editing in Notepad and Task Manager

New projects include a browser SDK for offline edits, a pending count, automatic reconnect sync and conflict review. Built apps can reload in the same tab after initial setup. Existing project files and databases are unchanged. [Read the four isolated browser results and limits](./QUICKSTART.md#work-offline-in-notepad-and-task-manager).

## 2026-12-23 · Encrypted database backups

Enabled daily encrypted database backups for operators. Two staging drills recovered sample data while preserving a newer write on the source. See the [recovery guide](./RECOVERY.md) and [verification record](./verification/recovery-2026-12-23.json) for what was tested and what remains unverified.

## 2026-12-23 · Public service status

Check [current availability and incident history](https://eprovider.site/status) without an account. [Measurement notes](./STATUS.md) cover sample counts, unknown periods, retention and the separate checks from GitHub.

## 2026-12-22

- Added the [chapter guide](./CONNECT_AI.md#watch-the-walkthrough) and [OUTFIELD authorization results](./EVIDENCE.md#outfield-connection-checks). The guide covers the permission screen and how to check a connection.
- Updated [plan defaults](./CAPABILITIES.md#project-limits), [template directory](./README.md#live-demos) and [availability labels](./MCP_TOOLS.md#current-execution-limits). [How the public pages stay current](./CONTRIBUTING.md#keeping-public-information-current).

## 2026-12-21

- Featured [OUTFIELD](https://eprovider.site/#outfield) on the shared homepage. The [store walkthrough](./QUICKSTART.md#start-with-outfield) covers three seasonal looks, stock by size, sign-in, pay-on-delivery orders and downloadable receipts.
- Refreshed 82 other gallery demos and five developer starters with individual layouts, new artwork, animations and reduced-motion support. Browse [all 83 demos](./README.md#all-83-live-demos) or review the [verification scope](./EVIDENCE.md#template-verification). Existing projects retain their files.
- The homepage now uses current gallery screenshots. Coffee Shop, Calendar Studio and Task Manager remain in the hero. The [What’s new section](https://eprovider.site/#new-in-eprovider) shows the three latest published updates from the [public archive](https://app.eprovider.site/updates).
- Updated the public, documentation, sign-in, registration and password recovery pages to share the homepage design. [Connect with AI](https://app.eprovider.site/connect-ai) offers client-specific setup paths.
- Simplified [project navigation](./CAPABILITIES.md#choosing-your-project-view) to 12 everyday shortcuts in Simple. Advanced retains the full menu. Compact and its external assistant handoff remain an administrator beta.

## 2026-12-20

- Updated Coffee Shop dependencies and corrected a preview warning about Vite’s built-in base path. The [maintenance checks](./EVIDENCE.md#coffee-shop-and-assistant-checks) covered sign-in, saved orders and receipt validation.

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
