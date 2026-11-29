# Quickstart

Get started with the hosted EProvider platform in a few minutes.

1. **Visit the platform:** Open [eprovider.site](https://eprovider.site/) and go to the console.
2. **Create an account:** Sign up with email or a supported social login provider and review the legal terms.
3. **Create or select a project:** Open the **Project Selector** (`/projects`) to pick an existing project or create a new one (AI-assisted, manual starter, or import where available).
4. **Connect a supported AI assistant:** Click **Connect AI** on the Project Selector (or open **AI Assistant Setup**), copy the MCP server URL (`https://supa.eprovider.site/mcp`), and add it as an OAuth connector in Claude, ChatGPT, Codex, Gemini, or another Streamable HTTP MCP client.
5. **Review and authorize permissions:** On the OAuth consent screen, choose the specific project(s) and smallest tool scope you need.
6. **Build your application:** Use your assistant (starting with `workflow_get_guidance`) or the browser Code Editor to scaffold and edit your app.
7. **Configure database, auth, and secrets:** Create tables and review migrations for your project, and store private backend values in **Secret Cloud** (never in browser source or chat).
8. **Preview and deploy:** Open a live preview to test your app, reserve a site name, verify build/test readiness, and promote a succeeded release when ready.

For full details, see [Platform Capabilities](./CAPABILITIES.md), [MCP Tool Catalog Guide](./MCP_TOOLS.md), and the [official Quickstart](https://app.eprovider.site/eproviderdocu/getting-started/quickstart).
