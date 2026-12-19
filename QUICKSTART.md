# Build a task board with EProvider

Try a working example, then create a project you can change and deploy. You can use the browser editor throughout. Connecting an AI assistant or a GitHub repository is optional.

## 1. Try a live demo

Open [Templates on the homepage](https://eprovider.site/#templates) or use a link below. Each example opens with sample content. Use fictional inputs and leave private information out of the demo.

| Template | What to try |
| --- | --- |
| [Coffee Shop](https://app.eprovider.site/template-demos/commerce-coffee/) | Open the menu, filter by Bakery and inspect the cinnamon bun. |
| [Calendar Studio](https://app.eprovider.site/template-demos/calendar-workspace/) | Choose **New event** and explore the schedule. |
| [Photographer Portfolio](https://app.eprovider.site/template-demos/portfolio-photographer/) | Choose **Portrait** to narrow the series. |
| [Flower Shop](https://app.eprovider.site/template-demos/commerce-flowers/) | Select the market bouquet and inspect the order options. |
| [Task Manager](https://app.eprovider.site/template-demos/task-manager/) | Add a task and move it to Done. |
| [Brand Designer Portfolio](https://app.eprovider.site/template-demos/portfolio-brand-designer/) | Filter the work by Packaging. |

## 2. Create your project

1. In the [Task Manager demo](https://app.eprovider.site/template-demos/task-manager/), choose **Create from Template**. [Sign in](https://app.eprovider.site/login) or [register](https://app.eprovider.site/register) if prompted.
2. You can also open [EProvider Templates](https://app.eprovider.site/projects?view=templates), find Task Manager and choose **Create from Template**.
3. Name the project **Launch Board** and select **Create Project**. Check the setup report for the database, authentication and the `task-summary` Edge Function. Confirm the project name in the console before editing.

Your project has its own workspace. Treat changes made in the public demo as temporary.

## 3. Change the heading

**In the editor**, locate the board heading in `src/pages/WorkspacePage.tsx`, change its visible text from “Task Manager” to “Launch Board” and save. Keep the surrounding markup and event handlers intact.

**With ChatGPT**, open [Connect with AI](https://app.eprovider.site/connect-ai), select ChatGPT and copy the MCP server URL. The hosted address is `https://supa.eprovider.site/mcp`.

1. If your workspace supports it, open **Plugins**, choose **Add** and select **Add custom MCP server**. The available controls depend on your account and workspace.
2. Enter **EProvider** as the name, paste the server URL and select **OAuth**. Read the warning and proceed only if you trust the server.
3. Review the EProvider consent screen. Choose only Launch Board and the file permissions needed for this edit. Check the access summary, then authorize the connection.
4. Return to EProvider to check the connection. Select EProvider in a new chat and try this prompt.

> In the Launch Board project, change the task board heading from “Task Manager” to “Launch Board”. Keep sign-in and database logic unchanged. Show me the diff and wait before deploying.

Review the diff. If an expected tool is missing, check the selected project and permissions and refresh the client’s tools. [Compare discovery and access](./MCP_TOOLS.md). For Claude, Gemini, Cursor and other supported clients, follow the instructions for that client in [Connect with AI](https://app.eprovider.site/connect-ai).

### Optional design review

> Review the Launch Board on a phone. Can someone add a task using only a keyboard? Explain what happens if saving fails. Report what you could verify and leave the project unchanged.

If your client shows tool activity, check which guide it read. The [design guide reference](./MCP_TOOLS.md#design-guides) explains how to check available guides and what each one covers.

## 4. Preview, test and deploy

1. In **Editor**, select **Start preview**. Check the build logs if the page does not load. Sign into the sample application using a test account if prompted.
2. Verify the new heading. Choose **New task**, add “Publish the homepage”, edit the status to **Done** and save. Refresh and check that the task is still there. Test the layout on a narrow screen too.
3. Review the build and test results. A readiness message marked **Not checked** means you still need to run those checks. Resolve errors before publishing. Keep private keys in **Secret Cloud** and out of browser code and chat.
4. Open **Deploy**, claim an available site name, select the intended site and choose **Deploy site** when ready to publish. Follow the build in deployment history. Open the site link after success and repeat the task test.

See [Platform capabilities](./CAPABILITIES.md), [EProvider documentation](https://app.eprovider.site/eproviderdocu) and [verification limits](./EVIDENCE.md).

