<div align="center">

![EProvider — Build, Deploy, and Integrate in Just Chat. AI-connected full-stack development and hosting.](./assets/hero.svg)

# EProvider — AI-connected full-stack development and hosting

**Build in your browser. Connect your preferred AI assistant. Deploy from the same project.**

[**Get Started**](./QUICKSTART.md) · [Official Website](https://eprovider.site/) · [Developer Documentation](https://app.eprovider.site/eproviderdocu) · [MCP Reference](./MCP_TOOLS.md)

**161 tools in the 19 December 2026 public catalog** · **AI-assisted and manual development** · **Public documentation, proprietary platform**

</div>

## What is EProvider?

EProvider is a **proprietary hosted full-stack development and hosting platform** at [eprovider.site](https://eprovider.site/). Build manually in the browser console, connect an AI assistant through the Model Context Protocol (MCP), or switch between both workflows on the same project.

> [!NOTE]
> This is EProvider's public transparency and developer reference repository, not an open-source release of the platform. Private platform source code, internal infrastructure configuration, and security enforcement internals are not included.

## From idea to live app

[Try the interactive examples](https://app.eprovider.site/) · [Connect ChatGPT, Claude, Gemini, Cursor or Codex](./CONNECT_AI.md) · [Check a published site](./HOSTING.md)

Choose a sample, copy a starter prompt and verify the assistant is looking at your project. Check **AI activity** to see the recorded operations. Review the change in Preview before deploying.

**20 December 2026.** Four additional sites passed the strict hosting policy checks. [Read the rollout results and limits](./HOSTING.md), including the linked task, note and calendar example.

## Try a template before signing up

Open the [template showcase](https://eprovider.site/#templates) or try any of these live demos. They use sample content. When you want your own workspace, choose **Create from Template**.

| Template | What to try |
| --- | --- |
| [Coffee Shop](https://app.eprovider.site/template-demos/commerce-coffee/) | Open the menu, filter by Bakery and inspect the cinnamon bun. |
| [Calendar Studio](https://app.eprovider.site/template-demos/calendar-workspace/) | Choose **New event** and explore the schedule. |
| [Photographer Portfolio](https://app.eprovider.site/template-demos/portfolio-photographer/) | Choose **Portrait** to narrow the series. |
| [Flower Shop](https://app.eprovider.site/template-demos/commerce-flowers/) | Select the market bouquet and inspect the order options. |
| [Task Manager](https://app.eprovider.site/template-demos/task-manager/) | Add a task and move it to Done. |
| [Brand Designer Portfolio](https://app.eprovider.site/template-demos/portfolio-brand-designer/) | Filter the work by Packaging. |

[Build and deploy your own task board](./QUICKSTART.md) · [Browse the gallery](https://app.eprovider.site/projects?view=templates) · [Connect with AI](https://app.eprovider.site/connect-ai)

## One project. Two ways to build.

![User-facing workflow: connect, build, preview and deploy.](./assets/workflow.svg)

**AI-assisted:** Connect a compatible MCP client, review and authorize project access, then ask your assistant to help build and integrate your application.

**Manual:** Open the browser workspace to edit code, manage resources, preview and deploy directly. You can switch between both workflows on the same project.

Connecting an AI assistant does not automatically grant access to every project or publish an application. You choose the projects and permissions to authorize.

[Connect an AI assistant](https://app.eprovider.site/eproviderdocu/ai/mcp-guide) · [Open the quickstart](./QUICKSTART.md)

*This diagram describes the user journey, not internal infrastructure.*

## Everything in one platform

![Nine platform capabilities: workspace, database, authentication, Edge Functions, Secret Cloud, deployment, GitHub, file storage and monitoring.](./assets/capabilities.svg)

- **Workspace and code editor:** Build and edit applications with live previews and development modes.
- **Database and authentication:** Manage application tables, review migrations, and add user sign-up, sign-in and sessions.
- **Edge Functions and Secret Cloud:** Develop backend functionality and manage private configuration.
- **GitHub and file storage:** Connect repositories for supported synchronization and builds, and manage application files.
- **Deployment and monitoring:** Preview applications, inspect build logs and manage releases.

[Explore all platform capabilities](./CAPABILITIES.md) · [View feature availability and roadmap](./ROADMAP.md)

Availability depends on project permissions, plan limits, rollout status, and runtime prerequisites.

## Your AI. Your project. Your choice.

![Documented AI client options: ChatGPT and Codex, Claude and Gemini.](./assets/ai-clients.svg)

**ChatGPT / Codex:** Custom MCP connectors and Codex CLI. **Claude:** Custom connectors and Claude Code. **Gemini:** Supported connected-app configurations and Gemini CLI. Other compatible Streamable HTTP MCP clients with OAuth support may also connect.

Client availability depends on the provider, account, region, and supported MCP capabilities. See the [official MCP setup guide](https://app.eprovider.site/eproviderdocu/ai/mcp-guide) and [FAQ](./FAQ.md) for details.

## Who EProvider is for

| Students & capstone developers | Independent developers | Development teams |
| --- | --- | --- |
| Build full-stack web apps with authentication, databases, and hosting without managing servers. | Build prototypes and production applications using chat or the browser workspace. | Collaborate on shared projects with role-based permissions and reviewable workflows. |

[Learn about EProvider's mission](./ABOUT_EPROVIDER.md)

## Get started

1. Try a [live demo](https://eprovider.site/#templates) and [create an account](https://app.eprovider.site/register) when you are ready.
2. Choose **Create from Template** or open [an existing project](https://app.eprovider.site/projects).
3. [Connect an AI assistant](https://app.eprovider.site/connect-ai) or open the browser editor.
4. Build your application and configure its required services.
5. Preview, verify, and deploy when ready.

[Build Task Manager](./QUICKSTART.md) · [Hosted quickstart](https://app.eprovider.site/eproviderdocu/getting-started/quickstart) · [API and OpenAPI](./API.md) · [Troubleshooting](./TROUBLESHOOTING.md) · [MCP examples](./MCP_EXAMPLES.md)

## Built-in development guides

Try asking “Review the checkout on a phone. Where could a customer get stuck?” An assistant can use `skills_list` to find relevant guides or `skills_read` to read one by name. The client chooses whether to call a tool.

The [design guide reference](./MCP_TOOLS.md#design-guides) pairs everyday requests with specific guides. The hosted catalog now advertises **14 guides**, including Hallmark for new landing pages and UI UX Pro Max for design systems and charts. In three read-only trials on the same storefront, ChatGPT and Claude each retrieved the expected guide for dashboard planning, storefront design and button interaction. Claude needed a tool refresh. Cursor completed OAuth, but its agent quota blocked the trials. [See what the clients actually did](./verification/CHECKS_2026-12-19.md).

## Research and verification

On one Cake Shop lookup, ChatGPT and Claude both found the correct build command in two calls. With the same root scope, serialized MCP payloads were 59.0% smaller for ChatGPT and 19.5% smaller for Claude by the benchmark tokenizer. Provider billing and total model tokens remain unknown.

[Charts, methods and limitations](./RESEARCH.md) · [Reproduce the checks](./verification/README.md)

## MCP tools and public verification

| Public reference | Purpose |
| --- | --- |
| [MCP tool catalog guide](./MCP_TOOLS.md) | Plain-language guide to 161 advertised tools and their impact labels. |
| [Machine-readable catalog](./tools.json) | Anonymous catalog metadata snapshot dated 2026-12-19. |
| [Anonymous catalog endpoint](https://supa.eprovider.site/mcp/catalog) | Advertised tool count and revision. |
| [Public verification suite](./verification/README.md) | Read-only public catalog verifier and synthetic tests without an account. |
| [Evidence and limits](./EVIDENCE.md) | Dated observations, verification scope, and limitations. |
| [Security review scope](./AUDIT_SCOPE.md) | Operator-led review categories and assurance limitations. |

> [!IMPORTANT]
> Tool discovery is not authorization or proof of execution. The snapshot records the advertised names and advisory hints on the review date. It does not establish that each tool has been tested. OAuth consent, project permissions, plan limits, maintenance state, and runtime prerequisites still apply.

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
