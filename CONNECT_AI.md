# Connect your AI assistant

EProvider gives you a browser editor, a database and a place to publish. An assistant can work with the tools your connection allows. You can also follow the [Task Manager tutorial](./QUICKSTART.md) entirely from the console.

## Start with a project you recognize

1. [Try a template](https://app.eprovider.site/#templates). A live demo uses example data. To work on your own copy, sign in, open **EProvider Templates**, choose **Create from Template**, name it and open the project.
2. Open [Connect with AI](https://app.eprovider.site/connect-ai). Pick your client. The standard remote Model Context Protocol (MCP) endpoint is `https://supa.eprovider.site/mcp`. The URL by itself does not authorize access.
3. Configure your client below. Follow the browser sign-in, check the account and read the access summary. Select the narrowest grant that suits your task. Decline if it covers projects or actions you do not intend to share.
4. Return to the client and enable the connection in the conversation. If a client shows a server as configured but lists no tools, finish authorization, refresh the tool list and check your workspace policy.

## Working from the console

Use [Connect with AI](https://app.eprovider.site/connect-ai) for setup. In a project, **AI Assistant** and **AI activity** are available in Simple mode. If you open an assistant in another tab, sign in with that provider and confirm EProvider is available in the chat. Opening a tab alone proves neither a connection nor permission to send messages. A browser sign-in, MCP authorization and a separately configured model API provider serve different purposes.

For an example that checks a real shop without submitting an order, try the [OUTFIELD review prompt](./QUICKSTART.md#ask-an-assistant-to-review-the-flow). Check the project name and access scope again before approving a change.

## Client setup

### ChatGPT

On the web, open **Plugins**, choose **Add**, then **Add custom MCP server**. Enter EProvider and the server URL. Choose OAuth. Review the warning before creating the plugin and use Install or Connect if shown. In a new conversation, select EProvider using `@`. Account and workspace controls can limit access. [OpenAI instructions](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

### Claude

Open **Customize → Connectors**. Choose **Add → Add custom connector**, enter the name EProvider and the remote URL, and select Connect. Choose the connector in your conversation. Managed workspaces may need an owner to add it first. [Claude instructions](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

### Gemini

In Gemini on the web, open **Settings → Connected Apps** and look for **Custom apps**. Add the server URL, choose Next and review the authorization. Use `@` in your prompt to select the app. If the option is unavailable for your account or region, [Gemini CLI](https://app.eprovider.site/connect-ai?assistant=gemini-cli) has a separate setup. [Google instructions](https://support.google.com/gemini/answer/17209137)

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

## Prove the connection before you edit

> Identify my Launch Board project. Read its package scripts and tell me the build command and where you found it. Do not edit, publish or create anything.

Replace Launch Board with your actual project name. If multiple matches exist, confirm the correct project before proceeding. Compare the answer with your editor. For the first change, try one reversible edit.

> Change only the board heading to Launch Board. Keep sign-in and database logic unchanged. Show me the diff and wait for my review before deploying.

Open **AI activity** in your project. Look under **Activity by client** for the time, tool and result. Some clients do not supply provider token totals. Missing usage is unknown. Estimated MCP payload counts cannot establish total model tokens or billing savings. [Measurement details](./RESEARCH.md)

## Preview and publish

Start a preview from the editor. Add a test task, change its status and reload. Open Deploy, check readiness, choose an available site name and start the deployment when ready. Open the public link and repeat the checks with test accounts. [Verify hosting policies](./HOSTING.md)

See the [Coffee Shop client checks](./EVIDENCE.md#coffee-shop-and-assistant-checks) for successful reads and the Gemini and Cursor limits. These instructions describe setup paths. They do not certify a fresh end-to-end run for every client, account tier or version.
