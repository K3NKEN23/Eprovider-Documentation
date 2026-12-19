# MCP context-efficiency baseline — 2026-12-14

**Status: proposed optimization, not shipped or token-benchmarked.** AI-assisted operator observation using a connected ChatGPT session and synthetic local checks. Not an independent audit, third-party endorsement, or universal performance guarantee.

## Observed inventory and payloads

The authenticated live MCP reference reported 161 unique tools at one catalog revision. The connected client exposed 159 matching names; `skills_list` and `skills_read` were advertised but not exposed in that session. The dated anonymous public repository snapshot lists 155 names (2026-11-30). These are different scopes; the anonymous count was not reverified in this environment. No project identifiers, source files, credentials, private connector responses or customer rows are included.

Method: serialize the client-visible tool name/description objects, whose descriptions include callable signatures, with JSON serialization. Measure UTF-8 bytes. Select exact names in original inventory order for manually constructed representative tool subsets. Calculate `100 × (1 − subset_bytes / full_bytes)`, rounded to two decimals. These are **host-adapted descriptor bytes**, not MCP wire bytes, model-context tokens, billed tokens or observed end-to-end savings. Discovery overhead, additional tools, results, caching, execution and task success are excluded.

| Illustrative task | Descriptors | UTF-8 bytes | Reduction vs. full |
| --- | ---: | ---: | ---: |
| Full client inventory | 159 | 85,070 | — |
| Edit a known file | 2 | 1,316 | 98.45% |
| Find and edit a file | 3 | 1,694 | 98.01% |
| Inspect database | 3 | 1,357 | 98.40% |
| Diagnose deployment | 4 | 1,923 | 97.74% |
| Migration example | 5 | 2,890 | 96.60% |

Known-file example: `workspace__read_file` and `workspace__update_file`. The read schema returns a checksum, which can be passed to the update tool. The example assumes a known authorized project and path and an appropriate small edit. Other tasks may need more tools. No writes, migrations, credential changes, production deployment, or execution of these task subsets was performed.

## Synthetic patch-argument experiment

A deterministic artificial 2,000-line text fixture was constructed. A single unique line was changed. The full-write JSON argument and a proposed exact-replacement patch argument were serialized using identical path and checksum values. Reconstruction from the patch produced exactly the same text as the full write. The full-write argument was 98,127 bytes; the hypothetical patch argument was 248 bytes (99.75% smaller). This is only a payload experiment, not proof that EProvider currently implements or accepts the patch tool, not a file edit in production, and not actual provider output tokens.

## Reproduction and limits

On Node.js 22 or later, run the proposed public utility from the repository root after owner approval:

```sh
node --test verification/benchmark-mcp-payload.test.mjs
node verification/benchmark-mcp-payload.mjs --synthetic-patch
node verification/benchmark-mcp-payload.mjs --live
```

All 8 synthetic unit tests passed on Node.js 22.16.0 in the review environment. The live anonymous check returned an inconclusive fetch failure; a separate endpoint probe failed DNS resolution. This is a review-environment limitation, not an endpoint outage finding. The `--live` mode verifies anonymous catalog metadata against the live wire descriptors and measures aggregate sizes. Its wire representation is not directly comparable to the host-adapted measurements above. An authorized client may export only its descriptor objects locally and run `--input <local-descriptors.json>` without publishing those descriptors. No API keys are required by the utility; the anonymous mode only performs catalog discovery, never tools/call. The historical client baseline cannot be reproduced byte-for-byte without the original descriptor wrapper and revision. Those raw authenticated descriptors are intentionally not published.

## Evidence interpretation

The observations support further work on progressive tool discovery, bounded reads and patch-based editing. They do not establish real token reductions. To publish actual savings, compare matched eager/deferred runs with provider-reported cumulative usage, caching, latency, cost and task-success metrics on disposable projects. Native-client compatibility and skill visibility must be independently checked. See [machine-readable record](./mcp-token-baseline-2026-12-14.json).
