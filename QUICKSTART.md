# Build a task board with Task Manager

Start with [the interactive demo](https://app.eprovider.site/template-demos/task-manager/). Move a card to **Done**. Changes there are temporary. This walkthrough uses a fresh project, two test accounts and one private task. Use fictional data throughout.

Prefer a shop? [Start with OUTFIELD](#start-with-outfield) or [browse all 83 demos](./README.md#all-83-live-demos).

## 1. Create Launch Board

Open [EProvider Templates](https://app.eprovider.site/projects?view=templates), sign in, find **Task Manager**, choose **Create from Template** and name it **Launch Board**. Check the project name and setup report. Wait for the database, tenant authentication and `task-summary` Edge Function to be ready. Stop on a setup error.

In **Editor**, start the preview. Find the board heading in the source, change the visible words “Task Manager” to “Launch Board”, save and check the preview. You can also [connect an assistant](https://app.eprovider.site/connect-ai) with access limited to this project. Ask it to change only the heading and show you the diff before deployment.

## 2. Register and sign in

The preview uses its own app accounts. Create test user A in the preview, sign out and sign back in. In a private window register test user B. Keep each window open.

To follow the same flow in code, use the template’s API client or run the following snippets in order in a local module with top-level await. Supply `projectId` (UUID), `projectSlug` (public slug), `schema` and `publicKey` from this project's configuration. Supply `email` and `password` for a fresh test user. Never use a console session, agent key or service-role secret in browser code.

```js
const base = "https://supa.eprovider.site"
const auth = "/projects/" + projectId + "/auth/"
const key = { apikey: publicKey }
async function send(path, method, headers, body) {
  const response = await fetch(base + path, {
    method, headers: body ? { ...headers, "Content-Type": "application/json" } : headers,
    body: JSON.stringify(body)
  })
  if (!response.ok) throw Error(method + " returned " + response.status)
  return response.status === 204 ? null : response.json()
}
const registered = await send(auth + "signup", "POST", key, { email, password })
await send(auth + "logout", "POST", key, { refresh_token: registered.refresh_token })
const session = await send(auth + "login", "POST", key, { email, password })
const bearer = { Authorization: "Bearer " + session.access_token }
const me = await send(auth + "user", "GET", bearer)
```

For an existing account, skip signup and the first logout. The current-user request uses the **tenant access token**. A project key by itself returns 401. Keep tokens out of logs, chat and commits.

## 3. Connect to the project database

In **Table Editor**, check that `tasks` exists in the selected project. Leave its row policies enabled. Each task has a `user_id`, `title` and `status`. The status options are `Backlog`, `In progress` and `Done`. The optional fields are `details`, `priority` and `due_date`.

```js
const read = { ...key, ...bearer, "Accept-Profile": schema }
const write = { ...key, ...bearer, "Content-Profile": schema,
  Prefer: "return=representation" }
const table = "/rest/tasks"
```

## 4. Create, read and change a private task

In the preview as A, add “Publish the homepage”, move it to **Done** and reload. The saved status should survive. The equivalent requests below create a separate row. Filter edits and deletes by its ID.

```js
const [task] = await send(table, "POST", write, {
  id: crypto.randomUUID(), user_id: me.id, title: "Publish the homepage", status: "Backlog"
})
const row = table + "?id=eq." + task.id
const [saved] = await send(row, "GET", read)
if (saved?.user_id !== me.id) throw Error("Owner check failed")
const updated = await send(row, "PATCH", write, { status: "Done" })
if (updated.length !== 1 || updated[0].status !== "Done") throw Error("Update failed")
```

## 5. Call the Edge Function

The report summarizes the rows supplied by the caller. Send only rows you just read or changed, up to 500 at a time. With one finished task, expect zero open and one completed.

```js
const report = await send("/functions/v1/" + projectSlug + "/task-summary",
  "POST", { ...key, ...bearer }, { rows: updated })
if (!report.ok || !report.summary.includes("1 completed")) throw Error("Check report")
```

## 6. Prove isolation and delete the test row

In B’s window, reload the board. A’s task should be absent. Create a task as B and check that A cannot see it either. For an API test, read A’s row using B’s headers, then try changing that same row as B. Both responses should be empty arrays. Confirm as A that the title is unchanged. An HTTP 200 alone proves nothing about which rows were affected.

```js
await send(row, "DELETE", write)
if ((await send(row, "GET", read)).length) throw Error("Delete failed")
await send(auth + "logout", "POST", key, { refresh_token: session.refresh_token })
```

### Run the complete check

Use a **disposable project** with open tenant signup. The [Node.js check](https://github.com/K3NKEN23/Eprovider-Documentation/blob/main/verification/task-manager.mjs) creates two synthetic accounts, checks both positive and negative cases, deletes its test task on success, and tests refresh rotation and logout. The accounts remain until you remove the test project. Never run this against a customer database.

From a checkout of [the public repository](https://github.com/K3NKEN23/Eprovider-Documentation), use Node.js 22 or later. Create a private local file outside the checkout named `task.env` with the following values from the same project.

```text
VITE_EPROVIDER_PROJECT_ID=your-project-uuid
VITE_EPROVIDER_SCHEMA=your-project-schema
VITE_EPROVIDER_ANON_KEY=your-public-project-key
EPROVIDER_PROJECT_SLUG=your-public-slug
```

```sh
node --env-file=../task.env verification/task-manager.mjs --disposable-project
```

Expect a single “Passed account…” line. A failed check stops the script. Review [troubleshooting](https://app.eprovider.site/eproviderdocu/resources/troubleshooting) and the [Task Manager API](https://app.eprovider.site/eproviderdocu/reference/rest-api) before retrying.

## 7. Deploy and verify

Review the source diff and the build output. Check the preview on a narrow screen and test keyboard entry. Resolve any skipped or failed checks. In **Deploy**, claim an available site name, confirm the target and choose **Deploy site** when ready to publish. Follow the build in deployment history.

Open the resulting URL in a clean browser session. Sign in with a test account, create a task, reload, verify the report and remove the task. Check the second account again. If a user sees someone else’s rows, stop sharing the site and investigate access policies immediately. A site rollback alone cannot restore database rows.

## Start with OUTFIELD

The [public demo](https://app.eprovider.site/template-demos/commerce-outfield/) is a way to try the shop before creating a project. Use the arrows to change the seasonal look, then return to the first look. Select **Ridge Shell**, choose a size and select **Add to bag → Demo checkout → Complete demo**. The receipt is a sample. This flow stays in the browser and sends no order.

### Create a working store

1. Sign in to the [template gallery](https://app.eprovider.site/projects?view=templates). Select **Storefronts → OUTFIELD → Create from Template**. Name your project and wait for setup to finish. Creating from the gallery provisions app authentication, the database and the receipt Edge Function. Copying the source files alone skips that setup.
2. Open **Editor**, start Preview and select an available size. From the bag, sign up with an app test account. The app account is separate from your EProvider console login.
3. On your own test project, place a test order with fictional delivery details. Check the total, stock for the selected size and the receipt download. Sign out, sign back in and check order history. If the order saved but the download failed, retry the receipt from the existing order.
4. Before launch, use a second test customer to check that the first customer's orders are private. Review your products, prices, shipping, returns and contact information. Use **Deploy** and repeat the checks on the published site.

OUTFIELD records payment due on delivery. A receipt shows the amount owed. Online card collection, tax handling, email delivery and fulfillment require separate work.

### Ask an assistant to review the flow

After you [connect an assistant](./CONNECT_AI.md), substitute your own project name in this request.

> Inspect only my OUTFIELD test store. Show where stock is checked by size and where an order receipt is created. Explain what happens if I retry the download. Leave files, inventory and orders unchanged.

See the [staging checks and their limits](./EVIDENCE.md#template-verification).
