# Public MCP catalog verification

## CodeMap and OUTFIELD

The [V2 pilot](./CODEMAP_2026-12-30.md#codemap-v2-and-ace-v2-pilot) records separate ChatGPT, Gemini and [Claude](./CODEMAP_2026-12-30.md#claude-on-31-december) pairs and staging results under `v2Pilot`. The offline test checks all three pairs, preserves the latency regression and keeps missing provider totals unknown.

Read the [browser comparison](./CODEMAP_2026-12-30.md) and the [sanitized measurements](./codemap-2026-12-30.json). The file keeps the original browser run in `hosted`, both follow-up trials in `navigationRetest` and the separate inference experiment in `local`. Run `node --test verification/codemap.test.mjs` at the repository root to check call counts, payload arithmetic, answers and regressions offline. This requires no credentials and makes no live calls.

The [provider token audit](./CODEMAP_2026-12-30.md#provider-token-audit) is recorded in `providerAudit`. All three savings fields are unknown. The test checks that a missing measurement stays distinct from a measured zero.

## Documentation checks

For the [live Task Manager results](../RESEARCH.md#task-manager-on-the-live-platform), see the [sanitized request log](./task-manager-2026-12-19.json). To reproduce the 19 `tutorial` requests, follow the [quickstart](../QUICKSTART.md) in a **disposable project**. The script removes its tasks and signs out. Both test accounts remain. It is excluded from CI.

The 13 `additional` requests were separate checks. To repeat them, call the report without credentials and with only the public key. While both accounts are signed in, send malformed `rows` as A, create an open task as B, and repeat the read and edit checks with the roles reversed. Attempt deletion as the other user for both tasks. Confirm both originals as their owners, check B’s report, then delete B’s row as B and confirm its removal. Finish the tutorial cleanup as A. Only use the two synthetic rows you created for this test.

The separate `postRelease` section records a client integration test after publication. The two new users started with empty boards. Each created a task, retrieved their own list and ran the report. The first user also changed the task status. Both removed their rows and signed out. This follow-up used the template API client with the deployed origin in Node.js. It is outside the tutorial script and CI.

### Repeat the deployed browser check

The [browser retest](../RESEARCH.md#signed-in-browser-retest-on-the-deployed-site) has its own `deployedBrowser` record. To repeat it on a disposable deployment, use fictional data and two fresh accounts. These steps create accounts that remain after sign-out.

1. Check the document’s response headers for an enforcing `Content-Security-Policy`. Open Preview Studio and confirm the audit results for the same hostname.
2. Open the public URL in two separate tabs. Register A and B, then sign out and sign back in. Check that both boards are empty.
3. As A, submit a task with Enter. Reload B’s tab and check it is still empty. As B, add a different task with **Add task**. Set A’s task to **Done** and B’s to **In progress**.
4. Reload both tabs. Check that each user sees only their own task. Select **Review overdue work** in both tabs. Expect one completed task for A, one open task for B and no overdue tasks.
5. Sign out in both tabs, exchange which account signs in to which tab and repeat step 4. Compare by account. Check the browser console for errors and policy violations.
6. Delete only A’s test task as A. Reload B’s board and confirm B’s task remains. Remove that task as B, reload both boards, sign out and reload again to verify the sign-in screen.

## Read-only documentation checks

Use Node.js 22 from the repository root with public network access. No login or key is required for these read-only checks.

```sh
node verification/check-examples.mjs
node verification/generate-api.mjs --check
```

The first command fetches the anonymous tool list and compares all [example calls](../MCP_EXAMPLES.md) with the JSON requests in the hosted MCP guide and tool reference. It checks tool names, required and unknown fields, the supported scalar constraints and six negative cases. It stops on unsupported schema keywords. It never submits the sample calls. A connected account may expose a different subset. To check a local render, add `--html PATH` with the folder containing `ai/mcp-guide.html` and `reference/mcp-tools.html`.

The second command checks the tutorial routes and reproduces [API.md](../API.md) and [openapi.json](../openapi.json) in memory. Omit `--check` to regenerate both. Body and header contracts require review and the [disposable test](../QUICKSTART.md), which writes test data and is excluded from CI. See [research and verification](../RESEARCH.md) for coverage and limitations.

Run from this repository's root using Node.js 22 or later. No package install, API keys, or EProvider account is required.

The verification scripts in this folder are [MIT-licensed](../LICENSE-MIT.txt). This guide is covered by [CC BY 4.0](../LICENSE-CC-BY-4.0.txt).

```sh
node --test verification/verify-mcp-catalog.test.mjs verification/benchmark-ace-mixed.test.mjs verification/benchmark-mcp-payload.test.mjs
node verification/verify-mcp-catalog.mjs
```

## What `verify-mcp-catalog.mjs` checks

- Makes one anonymous `GET /mcp/catalog` and one anonymous JSON-RPC `tools/list` request to `https://supa.eprovider.site/mcp`.
- Rejects redirects (`redirect: "error"`), omits credentials, enforces a 10-second timeout, and caps response size at 2 MiB.
- Computes the descriptor SHA-256 revision in memory and compares tool names and advisory `readOnlyHint` values against [`tools.json`](../tools.json).
- Exit codes: **0** match, **1** catalog changed, **2** verification failed (including inconsistent replies during a rollout).

A match proves what the anonymous discovery endpoint advertised at the time of the check. It does not grant access or prove that any individual account can execute a tool.

## Anonymous vs. authenticated catalog revisions

- **Anonymous discovery (`/mcp/catalog` and unauthenticated `tools/list`):** Computes its SHA-256 `revision` over single-project anonymous wire descriptors (`tools.json`).
- **Authenticated `documentation_read` (`reference/mcp-tools`):** Computes `catalog.revision` over the active connection's wire descriptors. On multi-project OAuth connections, descriptors include a `project_id` input parameter and multi-project selection guidance, so `catalog.revision` intentionally differs from the anonymous snapshot revision even when both advertise the exact same tool names.

## Supplementary verification records

- [Connected ChatGPT limited verification (2026-11-30)](./MCP_VERIFICATION_2026-11-30.md) ([JSON](./mcp-verification-2026-11-30.json))

## Production MCP payloads

The [workspace read retest](./READS_2026-12-19.md) shows before and after payloads for ChatGPT and Claude separately, with a fixed-depth control. Run `node --test verification/reads.test.mjs` to check the [sanitized data](./reads-2026-12-19.json) and [chart](./reads-2026-12-19.svg).

The [build command comparison](./LOOKUP_2026-12-19.md) covers production activity and a separate local reference. [Recorded counts](./lookup-2026-12-19.json) include the eight live operations and their dashboard reconciliation. Run `node --test verification/lookup.test.mjs` offline to verify the numbers and graph. The optional [filesystem reference](./measure-filesystem.mjs) needs Node.js 24, pinned packages and a separate QA checkout.

## Adaptive Context Engine research

- [Model token measurements, lookup and editing](./CONTEXT_2026-12-19.md) with [all attempts](./context-2026-12-19.json). Check totals and charts with `node --test verification/context.test.mjs`. Repeating inference requires a local model.
- [Skills, access and project activity](./CHECKS_2026-12-19.md) separates hosted observations from isolated tests.

Keep the [original benchmark](./MCP_TOKEN_BASELINE_2026-12-14.md) and the mixed fixture separate. The adaptive comparator retains every oversized patch. The [19 December verification notes](./ACE_EVIDENCE_2026-12-19.md) refer to 161 names. The 31 December snapshot contains 165.
