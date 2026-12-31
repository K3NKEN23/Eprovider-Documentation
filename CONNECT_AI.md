# Connect your AI assistant

EProvider gives you a browser editor, a database and a place to publish. An assistant can work with the tools your connection allows. You can also follow the [Task Manager tutorial](./QUICKSTART.md) entirely from the console.

## Watch the walkthrough

<!-- sync:chapters -->
[Watch the 5:31 walkthrough](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4) · [Open the interactive player and transcript](https://app.eprovider.site/connect-ai)

Choose your assistant, then watch **Project permissions & verification** at 4:35. The player has 13 chapters and English captions.

- [0:00 · Before you connect](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=0)
- [0:19 · ChatGPT](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=19.375)
- [1:02 · Claude](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=62.875)
- [1:47 · Gemini](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=107)
- [2:32 · Grok](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=152.417)
- [2:56 · Microsoft Copilot](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=176.583)
- [3:15 · Cursor](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=195.708)
- [3:31 · GitHub Copilot in VS Code](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=211.417)
- [3:48 · Codex CLI](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=228.125)
- [3:58 · Claude Code](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=238.25)
- [4:09 · Gemini CLI](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=249.958)
- [4:23 · Other MCP clients](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=263.125)
- [4:35 · Project permissions & verification](https://app.eprovider.site/guides/connect-v2/walkthrough.mp4#t=275.375)
<!-- /sync:chapters -->

## Start with a project you recognize

1. [Try a template](https://app.eprovider.site/#templates). A live demo uses example data. To work on your own copy, sign in, open **EProvider Templates**, choose **Create from Template**, name it and open the project.
2. Open [Connect with AI](https://app.eprovider.site/connect-ai). Pick your client. The standard remote Model Context Protocol (MCP) endpoint is `https://supa.eprovider.site/mcp`. The URL by itself does not authorize access.
3. Configure your client below. Follow the browser sign-in, check the account and read the access summary. Select the narrowest grant that suits your task. Decline if it covers projects or actions you do not intend to share.
4. Return to the client and enable the connection in the conversation. If a client shows a server as configured but lists no tools, finish authorization, refresh the tool list and check your workspace policy.

## Check access without replacing a key

<!-- sync:mcp-guide -->
2026-12-31 · Eligible assistants now receive a tool access summary through ordinary catalog reads.

Ask how many tools your project connection offers, how many are marked read-only and how many of those need no inputs. The assistant can use an existing catalog read without a manual refresh or a replacement key. If your client asks for approval, check the project and the requested action.

Look for `tool_access_summary` in `discover_tools`, `get_platform_capabilities` or `documentation_read` for `reference/mcp-tools`. If your client lists `get_tool_access_summary`, you can also call it directly with no arguments. The three counts are `active`, `readOnly` and `readOnlyWithoutRequiredInputs`.

The server counts active descriptors visible to the selected project. Read-only uses `readOnlyHint`. No required inputs means the top-level schema has no required fields. Conditional checks and runtime restrictions may still apply.

The summary requires discovery, capabilities and the summary itself to be available to your connection. Paused tools are excluded. A compact unchanged result can omit the summary. A read-only hint never grants permission to act.
<!-- /sync:mcp-guide -->

Read the [other supported operations](./MCP_TOOLS.md#updates-for-existing-connections) and [test results](./verification/README.md#automatic-tool-access-checks). A new standalone name can still require a client refresh. Start with the existing read when available. Never expand permissions just to match an example count.

## Review the permission screen

Confirm the requesting client, choose **One project** and check its name. Start with read-only access where offered. **Workspace** can allow file edits. **Database** limits the tool group to database work. **All** includes all tool groups within the selected project scope. Check whether writes are enabled and review project creation, public key setup and migration approval separately. Cancel if you cannot get the scope you need.

Select **Authorize connection** only after checking the summary. Complete any remaining prompts in your assistant. In **Manage connections and permissions**, check the project and scope. Use **Disconnect** to revoke the grant. A saved URL alone does not prove the client can read a project.

## Working from the console

Use [Connect with AI](https://app.eprovider.site/connect-ai) for setup. In a project, **AI Assistant** and **AI activity** are available in Simple mode. If you open an assistant in another tab, sign in with that provider and confirm EProvider is available in the chat. Opening a tab alone proves neither a connection nor permission to send messages. A browser sign-in, MCP authorization and a separately configured model API provider serve different purposes.

For an example that checks a real shop without submitting an order, try the [OUTFIELD review prompt](./QUICKSTART.md#ask-an-assistant-to-review-the-flow). Check the project name and access scope again before approving a change.

## Client setup

### ChatGPT

On the web, open **Plugins**, choose **Add**, then **Add custom MCP server**. Enter EProvider and the server URL. Choose OAuth. Review the warning before creating the plugin and use Install or Connect if shown. In a new conversation, select EProvider using `@`. Account and workspace controls can limit access. [OpenAI instructions](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

### Claude

Open **Plugins → Connectors** or **Customize → Connectors**. Choose **Add → Add custom connector** and enter the remote URL. If Claude suggests no sign-in, choose **OAuth** and **Automatic registration**. Add the connector and select Connect. Choose the connector in your conversation. Managed workspaces may need an owner to add it first. [Claude instructions](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

### Gemini

Open **Connectors → Create custom app** or **Settings → Connected Apps → Custom apps**. Enter the server URL, leave optional credentials blank, choose Next and review the authorization. If a sign-in link expires, restart from the connector. Review the available actions and finish connecting. Use `@` in your prompt to select the app. If the option is unavailable for your account or region, [Gemini CLI](https://app.eprovider.site/connect-ai?assistant=gemini-cli) has a separate setup. [Google instructions](https://support.google.com/gemini/answer/17209137)

### Grok and Microsoft Copilot

In Grok, open **Library → Apps → Connect apps**. Choose **Add a custom connector**, enter the name and server address, and select **Add MCP**. Check for the project grant before assuming access.

In Microsoft Copilot on the web, look in **Settings → Sources**. The recorded account offered no custom server. **GitHub Copilot in VS Code** uses a separate [editor setup](https://code.visualstudio.com/docs/agent-customization/mcp-servers). Run **MCP: Add Server**, choose HTTP, paste the address and review the trust prompt before signing in.

### Cursor

In your project's `.cursor/mcp.json`, merge this entry into your existing `mcpServers` object. Keep other servers intact.

```json
{
  "mcpServers": {
    "eprovider": {
      "url": "https://supa.eprovider.site/mcp"
    }
  }
}
```

Save the file. In Cursor's MCP settings, select the server and follow the browser sign-in. Verify that tools appear in the editor. Keep passwords and access tokens out of source control. [Cursor instructions](https://cursor.com/docs/mcp)

### Codex CLI

With Codex installed, register the server once. If sign-in hasn't completed, run the login command. Check the server list and use `/mcp` inside Codex.

```sh
codex mcp add eprovider --url https://supa.eprovider.site/mcp
codex mcp login eprovider
codex mcp list
```

[Codex instructions](https://developers.openai.com/codex/mcp/) · [Other clients](https://app.eprovider.site/eproviderdocu/ai/mcp-guide)

### Claude Code, Gemini CLI and other clients

Open the [hosted MCP guide](https://app.eprovider.site/eproviderdocu/ai/mcp-guide) for the client-specific commands. For another client, check for remote Streamable HTTP and OAuth support. Select the server, then finish browser authorization.

## Prove the connection before you edit

> Identify my Launch Board project. Read its package scripts and tell me the build command and where you found it. Do not edit, publish or create anything.

Replace Launch Board with your actual project name. If multiple matches exist, confirm the correct project before proceeding. Compare the answer with your editor. For the first change, try one reversible edit.

> Change only the board heading to Launch Board. Keep sign-in and database logic unchanged. Show me the diff and wait for my review before deploying.

Open **AI activity** in your project. Look under **Activity by client** for the time, tool and result. Some clients do not supply provider token totals. Missing usage is unknown. Estimated MCP payload counts cannot establish total model tokens or billing savings. [Measurement details](./RESEARCH.md)

### Check which tools your assistant chose

In a sample OUTFIELD project, ask “Who calls checkout? Show the file and line number for the definition and each direct call. Name the database routine it invokes. Work read-only.” Compare the answer with the saved files.

In **AI activity**, a successful `workspace.code_map` entry confirms a direct lookup. A `discover_tools` response can also include a map. Check the response when available because the event name alone cannot confirm a trace. Some assistants may still choose search and file reads.

If an individual tool is missing after you check the current connection, try **Settings → Plugins → EProvider → Refresh tools** and start a new chat. This was the path used in the [OUTFIELD retest](./verification/CODEMAP_2026-12-30.md). Keep the existing project permissions. [Hosted setup guide](https://app.eprovider.site/eproviderdocu/ai/mcp-guide)

## Preview and publish

Start a preview from the editor. Add a test task, change its status and reload. Open Deploy, check readiness, choose an available site name and start the deployment when ready. Open the public link and repeat the checks with test accounts. [Verify hosting policies](./HOSTING.md)

See the [OUTFIELD connection checks](./EVIDENCE.md#outfield-connection-checks) for the latest authorization results and the earlier [Coffee Shop client checks](./EVIDENCE.md#coffee-shop-and-assistant-checks) for successful reads and the Gemini and Cursor limits. These instructions describe setup paths. They do not certify a fresh end-to-end run for every client, account tier or version.
