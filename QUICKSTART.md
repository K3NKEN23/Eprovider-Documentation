# Build a task board with Task Manager

Start with [the interactive demo](https://app.eprovider.site/template-demos/task-manager/). Move a card to **Done**. Changes there are temporary. This walkthrough uses a fresh project, two test accounts and one private task. Use fictional data throughout.

Already have the built app? [Try offline editing in Notepad or Task Manager](#work-offline-in-notepad-and-task-manager).

Building your own app? [Install the browser SDK](#install-the-browser-sdk).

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

In **Table Editor**, check that `tasks` exists in the selected project. Leave its row policies enabled. Each task has a `user_id`, `title` and `status`. The status options are `Backlog`, `In progress` and `Done`. Fresh offline projects also have a `sync_version` field. The optional fields are `details`, `priority` and `due_date`.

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
const versioned = value => row + (value.sync_version ? "&sync_version=eq." + value.sync_version : "")
const updated = await send(versioned(saved), "PATCH", write, { status: "Done" })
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
await send(versioned(updated[0]), "DELETE", write)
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

## Work offline in Notepad and Task Manager

New projects created from **Notepad App** and **Task Manager** include EProvider's browser SDK. You can save a note or move a task without a connection. The app sends saved changes to your project when it reconnects.

Use a new project from [Create from Template](https://app.eprovider.site/projects/new/manual?intent=manual). The public gallery demos use sample content. Existing projects keep their original code and database.

### Try it

1. Open the built app in its own HTTPS tab on a trusted device. Create an account or sign in while online.
2. Wait for **Synced** and **Available offline in this tab**. Save one note or task. Wait for **Synced** again.
3. Disconnect. In Notepad, edit the title, tags or Markdown and choose **Save note**. In Task Manager, open a task, change its status or due date and choose **Save task**.
4. Check the pending count. Reload the same tab and confirm your saved changes are visible. Unsaved form text is outside the queue.
5. Reconnect with the tab open. Wait for **Synced** and confirm the saved version in a second signed-in session. Use **Sync now** to retry a check.

**Synced** means the latest check succeeded and this browser has no queued writes for the collection. Other devices may make later changes. Focus the tab or use **Sync now** to check again. **Keep this tab open** means the app hasn't confirmed offline reload support. The development server and embedded previews do not install the reload cache.

### When two people or devices edit the same record

The app checks the version you edited before updating or deleting a row. If the server has changed, compare **This device** with **Server**. Copy any text you want to combine before selecting a version. **Keep device version** sends the reviewed local change. **Use server version** discards the pending change for that item. A missing record can mean the row was deleted or you lost access. Keeping a local edit in that case creates a new row under your own account.

### Limits and privacy

- Sign-in, session renewal, notebook export and overdue reports require a connection. Reports wait until the pending changes have synced. The app does not sync in the background after you close it.
- The session lives in the current tab. If you close it, sign in online with the same account in the same browser profile and site to resume pending work.
- Browser storage is separated by API origin, project, schema, account and table. It is readable by the browser profile and scripts running on the same site. Signing out leaves local copies on the device. Avoid shared devices or sensitive data.
- Browser storage can be cleared or evicted. Wait for sync before clearing site data. The public page cache contains the app shell and static files. Private rows use IndexedDB.
- Use a modern browser with IndexedDB, Web Locks and service workers. Each collection supports up to 1,000 visible rows and 500 queued operations. Server reports accept up to 500 rows.

### For developers

The templates include a working example of offline sync. [Install the browser SDK](#install-the-browser-sdk) for an app you maintain separately.

## Install the browser SDK

Use [`@eprovider/client`](https://www.npmjs.com/package/@eprovider/client/v/0.2.0-alpha.1) to add email sign-in, database queries, offline editing and Edge Function calls to your own web app. Notepad and Task Manager already include the client in `src/api/sdk`. Skip the npm install when using those starters.

The MIT-licensed package ships ES modules and TypeScript declarations with no runtime dependencies. The hosted EProvider platform remains proprietary.

```sh
npm install --save-exact @eprovider/client@alpha
```

The `alpha` tag can move to a newer preview. At release, npm also pointed `latest` at this alpha. An unqualified install could therefore select a prerelease. To reproduce the version tested here, run `npm install --save-exact @eprovider/client@0.2.0-alpha.1` instead. Commit your lockfile.

### Connect a custom app

The following Vite example reads the four public values from your project connection details. Use the API origin without a path, the project UUID, the project's public anon key and its tenant schema. Browser variables are visible to users. Keep service keys, tokens and secrets on the server. Allow the exact browser origin in your project's API configuration.

```ts
import { createClient } from "@eprovider/client"

const client = createClient({
  projectUrl: import.meta.env.VITE_EPROVIDER_URL,
  projectId: import.meta.env.VITE_EPROVIDER_PROJECT_ID,
  publicKey: import.meta.env.VITE_EPROVIDER_PUBLIC_KEY,
  schema: import.meta.env.VITE_EPROVIDER_SCHEMA,
})

async function signIn(email: string, password: string) {
  const result = await client.auth.signInWithPassword({ email, password })
  if (result.error) throw new Error(result.error.message)
  return result.data.user
}
```

Call `signIn` from your sign-in form while online. By default, the client keeps the session in memory. You can opt into `sessionPersistence: "sessionStorage"` for same-tab reloads on a trusted device. To reload the page while offline, your app also needs a service worker that caches only its public static files.

### Subscribe to offline changes

For offline edits, configure tenant authentication, owner-based row policies and UUID fields named `id` and `sync_version`. The starter assigns ownership to the signed-in user and verifies the owner on insert. Older clients may still supply their own user ID. Every writer must advance the version, including SQL writers. Never re-use deleted IDs. Review your existing schema and test changes in a separate environment first. Do not replay a starter migration over live data.

After signing in, subscribe to changes while the view is open. This example assumes a table matching the Notepad schema.

```ts
type Note = {
  title: string
  body: string
  tags: string[]
  pinned: boolean
  archived: boolean
  created_at?: string
  revisions?: { title: string, body: string, saved_at: string }[]
}
const notes = client.offline.from<Note>(
  "notes",
  ["title", "body", "tags", "pinned", "archived"],
  { readOnly: ["created_at", "revisions"] }
)
const stop = notes.subscribe(({ data, error }) => {
  if (error) {
    console.warn(error.code)
    return
  }
  console.log(data.pending, data.conflicts.length)
})
// Call stop() when leaving this view.
```

Keep a single consistent column list for the collection across versions. Writable values may be strings, finite numbers, booleans, null or lists of strings. Pass the exact row the user saw to `update(row, patch)` and `delete(row)`. Local success confirms a browser write. Check the pending count and conflicts before reporting server success. Normal database calls remain online. Keep payments, emails and other external effects out of this queue.

For conflict resolution, offline storage limits and API details, see `OFFLINE.md` and `API_CONTRACT.md` in the installed package.

### Verification on 23 December 2026

**Public npm install.** The `alpha` tag resolved to `0.2.0-alpha.1` in a fresh project with an empty cache and no npm login. The archive integrity and all 17 installed files matched the release candidate. The TypeScript examples compiled. All 16 SDK tests passed against the installed package using simulated API responses and an in-memory IndexedDB implementation.

To check your installation, run these commands from your app folder after installing the package.

```sh
npm ls @eprovider/client
node --input-type=module -e "import { createClient } from '@eprovider/client'; console.log(typeof createClient)"
```

The second command should print `function`. It checks the import without calling a project API.

**Browser tests with the npm package.** We created two fresh, isolated EProvider projects and built test copies of Notepad and Task Manager. We excluded the bundled `src/api/sdk`, switched the imports to `@eprovider/client` and pinned `0.2.0-alpha.1`. Both lockfiles matched the npm archive integrity. Each production build included all six SDK modules from the installed package. The two apps passed their TypeScript checks and all six starter tests.

| Chromium setup | Notepad | Task Manager | Conflict choice tested |
| --- | --- | --- | --- |
| Desktop, 1440 × 900 | Passed | Passed | Keep device version |
| Touch phone emulation, 390 × 844 | Passed | Passed | Use server version |

Each of the four runs used two test accounts and real EProvider app authentication, PostgreSQL and Edge Functions. Here is what passed.

1. **Sign in online.** The first user created an account and saved two records. A separate SDK session signed in with the same credentials.
2. **Edit offline.** With the browser offline, the user edited one record, added another and deleted the other original. Reloading the same tab showed the pending changes. PostgreSQL still held the original two titles. The report action was disabled.
3. **Reconnect.** With no click on **Sync now**, the app reached **Synced**. PostgreSQL contained exactly the edited and new records. The edit kept its ID, changed its version and preserved the saved text. An authenticated report returned HTTP 200.
4. **Resolve a conflict.** A separate session changed the same record during a second disconnection. After reconnecting, the user reviewed both copies. The database reflected the choice shown above.
5. **Switch accounts.** The second account could neither read nor change the first user's rows. An insert claiming the first user's ID returned HTTP 403. After sign-out and sign-in as the second user, the first user's items were absent from the view.

To repeat the offline sequence, follow [Try it](#try-it) in a disposable project. The stock templates still include their own SDK source. For an npm-specific check, verify that your build imports the installed package and excludes the bundled copy.

**Scope.** These tests ran locally against isolated services. Each viewport used its own browser session. The run did not cover the hosted site, a physical iOS or Android device, or a handoff between devices. Earlier catalog checks covered the bundled templates separately.

### Local apps using only the npm client

On 23 December 2026 we repeated the four browser runs in fresh, isolated Notepad and Task Manager projects. These local builds used `@eprovider/client@0.2.0-alpha.1` for every app request, including reports. The browser app needed no database password, service key or custom API proxy. The stock gallery templates still ship their own SDK source.

| App | Local browser origin | Desktop Chromium | Touch phone emulation | Authenticated report |
| --- | --- | --- | --- | --- |
| Notepad | `http://127.0.0.1:4173` | Passed | Passed | `notes-summary` returned 200 |
| Task Manager | `http://127.0.0.1:4174` | Passed | Passed | `task-summary` returned 200 |

A second session signed in through the installed SDK and read the same user's rows with `client.db.from(...).select(...)`. During an offline edit, addition, deletion and reload, the second session still saw the original records unchanged. When the browser reconnected, the second session saw exactly the edited and new records without a manual sync. Both apps also passed conflict review, sign-out and account isolation checks.

**Connecting a local app.** Use one provisioned project per app. Pass its API origin, project UUID, public anon key and tenant schema to [`createClient`](#connect-a-custom-app). Use `client.auth` for sign-in, `client.offline.from` for offline collections and `client.functions.invoke` with `auth: "required"` for signed-in reports. Test a production build in a standalone tab and wait for **Available offline in this tab** before [disconnecting](#try-it).

### Allow a local browser app

As the project owner, open **Advanced → API Keys → Local development**. Enter the address from the browser, including the port, then select **Allow for 24 hours**. For the two examples above, approve `http://127.0.0.1:4173` in Notepad and `http://127.0.0.1:4174` in Task Manager. Each project starts with local access off. You can keep both sites unpublished.

- Use HTTP or HTTPS with `localhost`, `127.0.0.1` or `[::1]` and a port from 1024 through 65535. The scheme, host and port must match. Leave out paths and query strings.
- Only approve ports you control. Another app running at the same address can use that origin. Choose **Revoke** when you finish, or let the permission expire.
- Use the project's public anon key and an app user's sign-in. The address alone gives no access to records. If access expires while offline, keep the tab and its site data, reapprove the same address and check that pending changes sync.

See [local connection troubleshooting](./TROUBLESHOOTING.md#local-sdk-connections) for checks to run before clearing any data.

### Live sync with private projects

On 23 December 2026, we created one private Notepad project and one private Task Manager project on the hosted EProvider service. We served both apps locally with the published `@eprovider/client@0.2.0-alpha.1` package. Both sites stayed unpublished. Each owner grant covered only the app's own loopback address for 24 hours.

| Local app | Browser viewport | Changes queued after reload | Live records before / during / after | Result |
| --- | --- | --- | --- | --- |
| Notepad | 1280 × 720 | 4 | 2 / 2 / 3 | Passed |
| Task Manager | 1440 × 900 | 2 | 2 / 2 / 3 | Passed |
| Notepad | 390 × 844 | 4 | 1 / 1 / 2 | Passed |
| Task Manager | 390 × 844 | 2 | 1 / 1 / 2 | Passed |

Each run used a separate test user. We signed in a second SDK session as that same user to read the live rows directly. A temporary service worker blocked the app's requests to EProvider while the second session stayed connected. The app kept its edits and a new record across a tab reload. The live rows stayed unchanged until we restored access. The number of queued operations can exceed the number of records because creating a draft, saving it and pinning it are separate actions.

Without pressing **Sync now**, each app returned to **Synced**. The second session saw the edited text, the pinned note or completed task, and exactly one new record. The untouched desktop record stayed unchanged. Both mobile layouts also retained the result after another online reload.

**Scope.** These were browser viewport tests with a controlled service outage. Physical phones, device-wide airplane mode and sync after closing the app were outside the test. The first Task Manager cache install failed because our temporary server omitted two images. We served both files and verified the offline indicator before starting its test.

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
