# Frequently Asked Questions

## Which plan and assistant do I need?

[Compare the plans](https://eprovider.site/PagePricing) and [project defaults](./CAPABILITIES.md#project-limits). External providers decide which accounts can add connectors. The [video and setup steps](./CONNECT_AI.md#watch-the-walkthrough) show where to look. [Recorded results](./EVIDENCE.md#outfield-connection-checks) are specific to the tested accounts.

## Does CodeMap save tokens in ChatGPT, Claude or Gemini?

Actual model token savings remain unverified. On one checkout question, the assistants opened fewer files after the navigation update. CodeMap was available in both runs and the chats supplied no provider totals. The [measurement report](./verification/CODEMAP_2026-12-30.md#provider-token-audit) explains how to interpret the results.

## Can I try a template before signing up?

Yes. Open the [template showcase](https://eprovider.site/#templates) and choose **Live Demo**. Use sample data. To make your own copy, select **Create from Template** and sign in. The [quickstart](./QUICKSTART.md) walks through a task board.

## Will the redesign change a site I already built?

Existing project files and published sites stay in place. Create a separate project to try the new layout. Compare it in Preview before bringing changes into your own site.

## Why does OUTFIELD show a sample receipt?

[Demo checkout](https://app.eprovider.site/template-demos/commerce-outfield/) runs locally with sample content. For persistent orders, create a project from the gallery and use an app account. The [store walkthrough](./QUICKSTART.md#start-with-outfield) explains payment on delivery.

## Where did my project tools go?

Use **Advanced** to find SQL Editor, Edge Functions, Secret Cloud and the other technical tools. [Simple mode](./CAPABILITIES.md#choosing-your-project-view) keeps 12 common shortcuts. Compact is currently an admin beta.

## What is EProvider?
EProvider is a proprietary hosted full-stack development and hosting platform at [eprovider.site](https://eprovider.site/) that combines workspaces, Postgres databases, authentication, storage, Edge Functions, Secret Cloud, and deployment.

## Is EProvider an AI model?
No. EProvider is a developer and hosting platform. You connect external AI assistants (such as Claude, ChatGPT, Codex, or Gemini) to your EProvider projects over the Model Context Protocol (MCP).

## Can EProvider connect to ChatGPT?
Yes. You can connect ChatGPT (custom MCP server with OAuth) and Codex CLI using the MCP URL shown in [Connect with AI](https://app.eprovider.site/connect-ai).

## Can EProvider connect to Claude?
Yes. You can connect Claude web/desktop custom connectors and Claude Code CLI using the OAuth MCP endpoint.

## Can EProvider connect to Gemini?
Yes. You can connect Gemini Connected Apps (where supported by your Google account/region) and Gemini CLI using the OAuth MCP setup instructions.

## How do I connect Cursor or Codex?

Follow the [client instructions](./CONNECT_AI.md) for your workspace or terminal. Start by asking the assistant to find your build command without making changes.

## Does EProvider automatically share users across all projects?

No. The [linked app example](./HOSTING.md) has dedicated identity and synchronization functions. Independent projects still need their own access controls and explicit integration.

## Can I use EProvider without AI?
Yes. Every project can be built and managed manually through the browser console (Code Editor, Table Editor, Schema & RLS, Migrations, Edge Functions, Secret Cloud, and Deployments).

## Can I build full-stack applications?
Yes. Projects support React/Vite/TypeScript frontends, SSR frameworks, per-project Postgres schemas, built-in app authentication, file storage, and TypeScript Edge Functions.

## Can I connect an existing project?
Yes. Where import is enabled, you can connect a GitHub repository or import a ZIP archive and inspect compatibility before deploying.

## Can I use a locally developed application with EProvider?
Yes. You can develop locally with your own editor, sync via GitHub or workspace tools, and connect to your project's public REST, Auth, Storage, and Edge Function endpoints.

## Is EProvider open source?
No. EProvider is a proprietary hosted platform. This repository is a public transparency and developer reference repository.

## What does the public repository contain?
It contains public documentation, the machine-readable anonymous MCP tool snapshot (`tools.json`), sanitized verification records, and MIT-licensed public catalog verification scripts (`verification/`).

## Does discovering an MCP tool grant permission to execute it?
No. Anonymous discovery (`tools/list`) only advertises tool names and advisory hints. Actual execution requires authentication, OAuth consent, project ownership/permissions, and any applicable feature or plan gates.

## Can I edit without an internet connection?
Yes. Fresh Notepad and Task Manager projects support offline edits after signing in online. Open the built app in its own tab and wait for the offline indicator before disconnecting. [Read the steps, storage limits and verification results](./QUICKSTART.md#work-offline-in-notepad-and-task-manager).

## What is the current availability of the SDK and CLI?
For a custom app, [install the MIT-licensed browser SDK](./QUICKSTART.md#install-the-browser-sdk) with `npm install --save-exact @eprovider/client@alpha`. New Notepad and Task Manager projects already include it. The dedicated Developer CLI is planned. See the [roadmap](./ROADMAP.md).
