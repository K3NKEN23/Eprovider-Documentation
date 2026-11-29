<div align="center">

# EProvider

### Build, Deploy, and Integrate in Just Chat.

**AI-connected full-stack development and hosting**

Build in your browser. Connect your preferred AI assistant. Deploy from the same project.

[Official Website](https://eprovider.site/) · [Developer Documentation](https://app.eprovider.site/eproviderdocu) · [Quickstart](./QUICKSTART.md) · [MCP Reference](./MCP_TOOLS.md)

</div>

| MCP catalog | Development workflows | Platform ownership |
| :---: | :---: | :---: |
| **155 advertised tools** | **AI-assisted + manual** | **Proprietary hosted platform** |
| [Explore tools](./MCP_TOOLS.md) | [Get started](./QUICKSTART.md) | [Public evidence](./EVIDENCE.md) |

## What is EProvider?

EProvider is a **proprietary hosted full-stack development and hosting platform** at [eprovider.site](https://eprovider.site/). Build manually in the browser console, connect an AI assistant through the Model Context Protocol (MCP), or switch between both workflows on the same project.

> [!NOTE]
> This is EProvider's public transparency and developer reference repository, not an open-source release of the platform. Private platform source code, internal infrastructure configuration, and security enforcement internals are not included.

## One project. Two ways to build.

| AI-assisted development | Manual development |
| --- | --- |
| Connect a supported AI assistant through MCP. | Open the browser-based Code Editor. |
| Review and authorize project permissions. | Manage your application's code and resources. |
| Ask your assistant to help build, integrate, and prepare your application. | Edit, preview, and manage deployment directly. |
| [Connect an AI assistant](https://app.eprovider.site/eproviderdocu/ai/mcp-guide) | [Open the quickstart](./QUICKSTART.md) |

```mermaid
flowchart TD
    A["Create or select a project"] --> B["AI assistant via MCP"]
    A --> C["Browser workspace"]
    B --> D["Review and authorize access"]
    D --> E["Build and integrate"]
    C --> E
    E --> F["Preview and verify"]
    F --> G["Review and deploy"]
    classDef entry fill:#173047,stroke:#60a5fa,color:#ffffff
    classDef stage fill:#1e293b,stroke:#94a3b8,color:#ffffff
    classDef finish fill:#134e4a,stroke:#5eead4,color:#ffffff
    class A,B,C entry
    class D,E,F stage
    class G finish
```

*User-facing development workflow; not an internal infrastructure or architecture diagram.*

Connecting an AI assistant does not automatically grant access to every project or publish an application. You choose the projects and permissions to authorize.

## Platform capabilities

| Capability | What you can do |
| --- | --- |
| **Workspace & code editor** | Build and edit applications, use live previews, and switch between development modes. |
| **Database** | Manage application tables and review database migrations. |
| **Authentication** | Add application sign-up, sign-in, and sessions. |
| **Edge Functions** | Develop and manage backend functionality. |
| **Secret Cloud** | Manage private backend configuration and environment variables. |
| **File storage** | Manage application files and storage buckets. |
| **GitHub integration** | Connect repositories for supported synchronization and builds. |
| **Deployment & monitoring** | Preview applications, inspect build logs, and manage releases. |

[Explore all platform capabilities](./CAPABILITIES.md) · [View feature availability and roadmap](./ROADMAP.md)

Availability depends on project permissions, plan limits, rollout status, and runtime prerequisites.

## Connect your preferred AI assistant

| AI client | Documented connection options |
| --- | --- |
| **ChatGPT / Codex** | Custom MCP connector and Codex CLI |
| **Claude** | Custom connectors and Claude Code |
| **Gemini** | Supported connected-app configurations and Gemini CLI |
| **Other MCP clients** | Compatible Streamable HTTP MCP clients with OAuth support |

Client availability depends on the provider, account, region, and supported MCP capabilities. See the [official MCP setup guide](https://app.eprovider.site/eproviderdocu/ai/mcp-guide) and [FAQ](./FAQ.md) for details.

## Who EProvider is for

| Students & capstone developers | Independent developers | Development teams |
| --- | --- | --- |
| Build full-stack web apps with authentication, databases, and hosting without managing servers. | Build prototypes and production applications using chat or the browser workspace. | Collaborate on shared projects with role-based permissions and reviewable workflows. |

[Learn about EProvider's mission](./ABOUT_EPROVIDER.md)

## Get started

1. Open [eprovider.site](https://eprovider.site/) and create an account.
2. Create or select your project.
3. Connect a compatible AI assistant or open the browser workspace.
4. Build your application and configure its required services.
5. Preview, verify, and deploy when ready.

[Read the full quickstart](./QUICKSTART.md) · [Official hosted quickstart](https://app.eprovider.site/eproviderdocu/getting-started/quickstart)

## MCP tools and public verification

| Public reference | Purpose |
| --- | --- |
| [MCP tool catalog guide](./MCP_TOOLS.md) | Plain-language guide to 155 advertised tools and their impact labels. |
| [Machine-readable catalog](./tools.json) | Anonymous catalog metadata snapshot dated 2026-11-30. |
| [Anonymous catalog endpoint](https://supa.eprovider.site/mcp/catalog) | Advertised tool count and revision. |
| [Public verification suite](./verification/README.md) | Read-only public catalog verifier and synthetic tests without an account. |
| [Evidence and limits](./EVIDENCE.md) | Dated observations, verification scope, and limitations. |
| [Security review scope](./AUDIT_SCOPE.md) | Operator-led review categories and assurance limitations. |

> [!IMPORTANT]
> Tool discovery is not authorization or proof of execution. The 155-tool catalog is a dated snapshot, not a claim that every tool has been independently tested or audited. OAuth consent, project permissions, plan limits, maintenance state, and runtime prerequisites still apply.

## Documentation library

| Learn & build | Transparency & support |
| --- | --- |
| [About EProvider](./ABOUT_EPROVIDER.md) | [Evidence and limits](./EVIDENCE.md) |
| [Quickstart](./QUICKSTART.md) | [Security review scope](./AUDIT_SCOPE.md) |
| [Platform capabilities](./CAPABILITIES.md) | [Security disclosure policy](./SECURITY.md) |
| [Frequently asked questions](./FAQ.md) | [Privacy, terms, and policies](./PRIVACY_AND_LEGAL.md) |
| [MCP tool catalog](./MCP_TOOLS.md) | [Public verification suite](./verification/README.md) |
| [Product roadmap](./ROADMAP.md) | [Contributing](./CONTRIBUTING.md) |
| [Product history](./HISTORY.md) | [Changelog](./CHANGELOG.md) |

### Official hosted guides

- [Public platform concepts](https://app.eprovider.site/eproviderdocu/connect/architecture-overview)
- [Security documentation](https://app.eprovider.site/eproviderdocu/security)
- [Deployment guide](https://app.eprovider.site/eproviderdocu/deployment)
- [Documentation sitemap](https://app.eprovider.site/sitemap.xml)
- [AI-readable documentation index](./llms.txt)

## Licensing

| Material | License |
| --- | --- |
| Original documentation prose and [llms.txt](./llms.txt) | [CC BY 4.0](./LICENSE-CC-BY-4.0.txt) |
| [Public catalog verifier](./verification/verify-mcp-catalog.mjs) and [its tests](./verification/verify-mcp-catalog.test.mjs) | [MIT](./LICENSE-MIT.txt) |
| EProvider platform implementation | Proprietary |
| EProvider names and logos | Not granted under CC BY 4.0 or MIT |

---

<div align="center">

**EProvider — Build, Deploy, and Integrate in Just Chat.**

[Visit EProvider](https://eprovider.site/) · [Read the documentation](https://app.eprovider.site/eproviderdocu) · [Report a security concern](./SECURITY.md)

</div>
