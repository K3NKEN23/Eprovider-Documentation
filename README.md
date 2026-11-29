# EProvider — Build, Deploy, and Integrate in Just Chat.

EProvider is a **proprietary hosted full-stack development and hosting platform** at [eprovider.site](https://eprovider.site/). You can build manually in the browser console, connect an AI assistant over the Model Context Protocol (MCP), or move between both workflows on the same project.

**This repository is a public transparency and developer reference repository—not an open-source release of the EProvider platform.** It does not contain private platform source code, internal infrastructure configuration, or security enforcement internals.

## Who EProvider is for

- **Students and capstone developers** building full-stack web apps with authentication, databases, and live hosting without managing servers.
- **Independent developers** shipping prototypes and production apps from chat or the browser workspace.
- **Development teams** collaborating across shared projects with role-based permissions and reviewable workflows.

## How EProvider works

Projects bring together workspaces, isolated Postgres schemas, authentication, file storage, Edge Functions, Secret Cloud, and web deployment. Connecting an AI assistant over MCP does not automatically publish an app or grant access to every project—you choose which projects and permissions to authorize on the consent screen.

## Start here

- [About EProvider](./ABOUT_EPROVIDER.md) — product mission, target audience, and how AI-assisted and manual workflows coexist.
- [Quickstart](./QUICKSTART.md) — step-by-step guide to creating a project, connecting an AI assistant, and deploying an app.
- [Platform Capabilities](./CAPABILITIES.md) — searchable overview of user-facing features across databases, auth, Edge Functions, storage, and hosting.
- [Frequently Asked Questions](./FAQ.md) — common questions on AI clients, full-stack support, MCP permissions, SDK/CLI status, and licensing.
- [MCP Tool Catalog Guide](./MCP_TOOLS.md) — plain-language guide to the 155 tools advertised in anonymous discovery and their impact labels.
- [Public Verification Suite](./verification/README.md) — run the read-only public MCP catalog verifier and synthetic tests without an account.
- [Evidence and Limits](./EVIDENCE.md) — dated live checks, isolated tests, and what each observation does and does not prove.
- [Security Review Scope](./AUDIT_SCOPE.md) — operator-led control categories reviewed and what remains unverified.
- [Product History](./HISTORY.md) — dated user-facing milestones and catalog observations.
- [Roadmap](./ROADMAP.md) — released, beta, alpha, and planned capabilities.
- [Privacy, Terms, and Policies](./PRIVACY_AND_LEGAL.md) — official legal documents and guidance for connected AI clients.
- [Security Disclosure Policy](./SECURITY.md) — how to report a security concern privately.
- [Contributing](./CONTRIBUTING.md) & [Changelog](./CHANGELOG.md) — how to suggest doc improvements and track public repo updates.

## Official guides

| Resource | What it covers |
| --- | --- |
| [Quickstart](https://app.eprovider.site/eproviderdocu/getting-started/quickstart) | Getting started on the hosted platform |
| [MCP setup](https://app.eprovider.site/eproviderdocu/ai/mcp-guide) | Connecting Claude, ChatGPT, Codex, Gemini, and other MCP clients |
| [Architecture overview](https://app.eprovider.site/eproviderdocu/connect/architecture-overview) | Public platform concepts |
| [Security docs](https://app.eprovider.site/eproviderdocu/security) | Product security guidance |
| [Deployment guide](https://app.eprovider.site/eproviderdocu/deployment) | Previews, builds, and publishing |
| [Public documentation sitemap](https://app.eprovider.site/sitemap.xml) | Canonical docs links for readers and crawlers |
| [MCP tool snapshot](./tools.json) | Machine-readable anonymous catalog metadata (updated 2026-11-30; 155 tools) |

The anonymous [catalog endpoint](https://supa.eprovider.site/mcp/catalog) reports the advertised tool count and revision. Discoverability is not authorization: OAuth consent, project ownership, plan limits, maintenance state, and runtime prerequisites still apply.

## Licensing

- **Documentation:** Original prose in this repository's Markdown files and [`llms.txt`](./llms.txt) is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](./LICENSE-CC-BY-4.0.txt).
- **Public verification scripts:** [`verification/verify-mcp-catalog.mjs`](./verification/verify-mcp-catalog.mjs) and [`verification/verify-mcp-catalog.test.mjs`](./verification/verify-mcp-catalog.test.mjs) are licensed under the [MIT License](./LICENSE-MIT.txt).
- **Platform & brand:** The EProvider platform implementation is proprietary, and EProvider names and logos are not granted under CC BY 4.0 or MIT.
