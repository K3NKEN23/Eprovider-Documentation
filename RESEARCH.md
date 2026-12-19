# Research and verification

[Start building](./QUICKSTART.md) · [Run the checks](./verification/README.md) · [Evidence boundaries](./EVIDENCE.md)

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

## Documentation checks

The [Task Manager check](./verification/task-manager.mjs) passed in an isolated instance with a fresh template project on 2026-12-19. The first run rejected a stale field with PGRST204. The corrected example uses `status` and sends `rows` to the report. The rerun checked signup, login, current user (200 with an app token and 401 with the key alone), private task creation, read, edit, summary, deletion, refresh rotation and logout. A second account received empty results when reading and editing the owner’s task. The owner’s title stayed unchanged.

This used the application services directly on an isolated test network. It did not test a customer project, browser navigation, public ingress or a new public deployment of the task board. [The API description](./API.md) covers that walkthrough. The [MCP examples](./MCP_EXAMPLES.md) are schema checks. They do not execute function changes or verify a particular account’s permissions.

A second fresh, isolated project ran the five JavaScript snippets extracted from the quickstart in order. They passed with transport directed to the isolated services.

**Hosted checks on 2026-12-19.** The [public docs sitemap](https://app.eprovider.site/sitemap.xml) listed the docs home and 102 articles. A comparison of the public HTML against the release found one CDN rewrite of an example email address. After switching that static example to a placeholder, all 102 article bodies and canonical URLs matched. This checks initial HTML. It cannot establish which pages a search engine has indexed.

The [schema check](./verification/check-examples.mjs) matched 12 rendered requests to the public catalog of 161 tools and rejected six invalid inputs. Ten tutorial operations matched the public route catalog. The generated specification passed OpenAPI 3.0.3 validation with Swagger Parser 12.1.0. These checks do not measure latency, uptime or provider token savings.

## Evidence still needed

First-party checks do not establish independent developer reproducibility, independent security assurance, long-term availability or recovery objectives. We have no independent assessment, measured uptime window or verified restore drill to report here. Before relying on a recovery target, request the scope, dates, failure conditions, measured recovery time and data loss from a representative restore test. See [audit scope](./AUDIT_SCOPE.md).
