# Adaptive Context Engine verification, 19 December 2026

**Engineering preview.** Only anonymous discovery was queried on the hosted service. The edit and accounting experiments ran on synthetic data. Provider token usage, billing, native client adoption and production readiness remain unverified.

## Separate baselines

| Scope | Result | Limits |
| --- | --- | --- |
| [30 November connected review](./MCP_VERIFICATION_2026-11-30.md) | 153 names matched | One connected client compared with the inventory supplied for that review |
| [30 November public snapshot](https://github.com/K3NKEN23/Eprovider-Documentation/blob/541b8e84c6b158a96f3f1e046c3a0859128f0283/tools.json) | 155 public definitions | Separate anonymous inventory recorded in the [changelog](../CHANGELOG.md) |
| [14 December operator report](./MCP_TOKEN_BASELINE_2026-12-14.md) | 161 server definitions and 159 visible in one ChatGPT connection | The two reported omissions were skills_list and skills_read. The 85,070 bytes measured client-displayed signatures |
| Original utility, anonymous rerun | 161 definitions, 98,067 bytes of serialized descriptors | Handpicked workflow subsets exclude discovery, execution and host adaptation |
| Replacement utility, anonymous rerun | 161 unique names including both skill tools, same revision as the original rerun | Different revision from 14 December. No signed-in client retest |
| Original utility, one synthetic edit | One changed line in 2,000. Full arguments 98,127 bytes, proposed patch 248 bytes, equal output | Simulates the edit. No write endpoint was invoked |

The two December descriptor samples have different measurement boundaries. Their difference cannot establish improvement or regression. The [JSON record](./ace-evidence-2026-12-19.json) retains the original utility's results intact, including its manually chosen subsets. Dates here use UTC+8. The timestamp in the rerun uses UTC.

## Replacement benchmark and adaptive selection

The mixed fixture changes one line per task in 2, 120 or 2,000 lines of Unicode source. There are 30 deterministic tasks, repeated three times each. Repetitions are repeated measurements of the same inputs. The unit is the UTF-8 length of serialized JSON arguments. The original file, intended change and checksum are already known. Neither discovery, prior reads, dry runs, tool envelopes nor replies enter that measurement.

All 90 patch outputs matched their full writes. **30 patches were larger**, each by 25 bytes on a two-line file. The independent comparator picks the smaller eligible representation, preferring full on ties. It chose 60 patches and 30 full writes. No choice exceeded the full write. The JSON record retains the 30 task and repetition pairs in `adaptive_payloads.larger_patches`.

A separate isolated run exercised the implementation with an in-memory workspace. The timings measure local helper work with version simulation. They exclude authorization, disk, transport, model and provider time.

| Mode | Correct files | Median argument bytes | Median ms | p95 ms |
| --- | ---: | ---: | ---: | ---: |
| Full content | 90/90 | 5,182 | 0.058 | 1.747 |
| Forced patch | 90/90 | 227 | 0.280 | 5.224 |
| Adaptive | 90/90 | 225 | 0.414 | 8.320 |

**Latency regressed** for both alternatives. The larger p95 in the adaptive run matters for short edits. No network latency or task-speed benefit was established. The portable comparator reproduces byte counts only. The implementation timings require the private test harness.

A different isolated experiment paired a complete read and write with a range read and patch at known lines. All 90 pairs matched. Both modes made two calls per task. Median request bytes went from 5,205 to 292 and median response bytes from 11,047 to 837. Median helper time increased from 0.160 to 0.285 ms. The p95 went from 4.878 to 3.750 ms. No model participated, and file equality tests only edit correctness.

## Regression log and final rerun

We kept each timing run separate. Repetitions share inputs, and background load was uncontrolled. The first run above remains the reference. The follow-up added validation and the final version keeps comparison details on dry runs only.

| Isolated run | Full median / p95 ms | Forced patch median / p95 ms | Adaptive median / p95 ms | Median bytes for range read and patch replies combined |
| --- | ---: | ---: | ---: | ---: |
| Initial | 0.058 / 1.747 | 0.280 / 5.224 | 0.414 / 8.320 | 837 |
| Intermediate | 0.050 / 1.243 | 0.219 / 4.269 | 0.331 / 6.164 | 1,329 |
| Final | 0.041 / 1.220 | 0.130 / 2.978 | 0.209 / 4.757 | 1,009 |

All three write experiments retained the same 30 larger patches, 60 patch choices and 30 full choices. The final adaptive write still took longer than the full write. Median response size for the separate read-and-patch experiment grew by 172 bytes versus the initial prototype. The final two-call experiment produced 90 matching files. Full versus range mode took 0.136 versus 0.254 ms at the median and 3.282 versus 4.352 ms at p95. The intermediate run also regressed at p95, from 7.291 to 10.710 ms. All three runs and their signed differences are in the JSON record.

## Discovery and project activity

The prototype retains the standard authorized tool list. A compatible host can defer selected definitions in its model request. The server can return ranked suggestions, exact schemas or up to two matching authorized guides. Revision checks support revalidation. Every action still requires its own authorization and applicable approvals.

An isolated project registry returned all 158 exact names. An initial 19 of 20 task queries included the expected tool in the first five results. A file-opening request missed the reader. After adjusting that match the same 20 queries passed. Guide selection matched the expected first choice or no guide on 20 of 20 examples. A final rerun retained 20/20 but search p95 increased from 3.858 to 9.632 ms across 60 calls. These are tuned regression fixtures. They do not measure held-out accuracy or native client decisions. Project-scoped counts and anonymous catalog counts differ by design.

The workspace prototype reads numbered ranges and applies exact, non-overlapping text edits with version checks. A host with complete verified source can choose before transmission. A dry run can recommend the next write, but the request already sent still counts. An isolated workspace test exercised locks, version history and read-only denial on both write paths.

The activity prototype separates operational metadata from final editor response counts. Project-level history omits prompts, source bodies and raw tool results. Direct MCP connections provide no whole-chat usage denominator. Only opted-in, attributable editor responses are included. Missing amounts stay unknown. Reported totals, derived totals and inconsistent reports are distinguished. Cache and reasoning subsets must not be counted twice. Synthetic records tested accounting and project boundaries. There is no invoice reconciliation or independently verified token or cost saving.

## Reproduce

Run from the repository root with Node.js 22 or later. The reference measurement environment used 22.16.0. These commands run offline.

```sh
node --test verification/*.test.mjs
node verification/benchmark-mcp-payload.mjs --synthetic-patch
node verification/benchmark-ace-mixed.mjs --synthetic-patch
node verification/benchmark-ace-mixed.mjs --adaptive
```

For two separate anonymous catalog measurements, run the following commands. Each queries the public service. Future counts and revisions may change.

```sh
node verification/benchmark-mcp-payload.mjs --live
node verification/benchmark-ace-mixed.mjs --live
```

## Provider comparison still required

Use an authorized test account and disposable projects. Match 30 tasks with three repetitions per mode. Alternate trial order. Fix the prompt, model revision, API version, initial files, permissions, effort, tool availability and cache state. Capture finalized provider counts once per generation, including retries. Record task quality and independent authorization tests. Fail the release review for cross-project exposure or critical regressions.

The optional command `node verification/benchmark-ace-mixed.mjs --matched private-trials.json` summarizes a local array of 180 aggregate records. Keep the input outside the repository. Include numeric task (1 through 30), rep (1 through 3), mode (full or ace), conditions (a 64-character lowercase hex identifier for the shared test configuration), boolean success and boundaryPass, nonnegative integer input, output, calls, retries, latencyMs and bytes, and costUSD as a number or null. Optional cachedInput, cacheWrite and reasoning fields represent known subsets of the input or output total. Supply null when missing. Their sample sizes track availability. Include all failed attempts in totals. Supply only measured provider counts. When counts are unavailable, skip this comparison. The tool checks pairing and structure. It cannot establish provenance. No live savings, competitive ranking or release approval is implied.
