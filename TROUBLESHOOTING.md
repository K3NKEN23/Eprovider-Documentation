# Troubleshooting EProvider

Check [service status and incidents](https://eprovider.site/status) first. If that page is unavailable, check the [external observations](./STATUS.md).

Start in the affected project. Note the project name, current branch, time in UTC and whether the failure happens in the editor, preview or deployed site. In the browser’s Network tab, reproduce the problem once. Look for the first failing request, its HTTP method, status and request ID. Do not share raw headers, cookies, tokens, private rows or an unredacted network export.

## Fast triage

| Symptom | First check | How to confirm recovery |
| --- | --- | --- |
| No request or a CORS error | Inspect the console for a bad base URL or a blocked preflight. Check the exact allowed origin including scheme and port. | Retry from the intended origin. Keep credential checks enabled. |
| 400 or PGRST204 | Compare the JSON keys against Table Editor in the selected schema. Task Manager uses `status` with `Done`, not a `completed` column. Check migration status before asking for a schema refresh. | Send a single minimal row and read it back as its owner. |
| 401 on sign-in | Use `POST /projects/{id}/auth/login` with the project’s public `apikey` and tenant credentials. Console accounts are separate. | Sign in using an account registered in this app. |
| 401 on current user | Send `GET /projects/{id}/auth/user` with `Authorization: Bearer <tenant-access-token>`. A project key alone fails. | Refresh once with the latest refresh token or sign in again. Confirm the expected user ID. |
| 403 or permission denied | Check the active project, grant, schema privileges and row policy for the affected role. | Retry the permitted action and repeat a deliberate denial with a separate test account. Never put a privileged key in the browser. |
| 404 on a real table or function | Use `/rest/tasks` with the correct profile. For `/functions/v1/<public-slug>/task-summary` confirm the slug and deployed version. | Read a known test row or call the function with `{"rows":[]}` as an authorized user. |
| 200 with empty arrays | Inspect the ID filter, schema and signed-in owner. A filtered write may affect zero rows. | Request `Prefer: return=representation`. Check the row count and re-read as the owner. |
| 409 or 412 during an edit | Another writer may have changed the file. A duplicate record can also cause a conflict. | Read the current version, merge deliberately and retry with the current checksum. Check existing rows before repeating inserts. |
| 429 | Check rate limits and any `Retry-After` response. Avoid loops, especially for account creation. | Wait, then retry once. Avoid duplicate writes on timeouts. |
| Timeout or 5xx | Check the request ID, recent deployments, service logs and whether the write completed. | Retry a read first. Escalate persistent errors with sanitized evidence. |

## App authentication and private data

Send the public key on signup, login, refresh and logout. On refresh, replace the stored refresh token once and coordinate requests between tabs. A stale token can return 401. Logout revokes the supplied refresh token. Do not assume immediate revocation of every access token.

For private rows send both the public key and the app user’s Bearer token. Set `Accept-Profile` on reads and `Content-Profile` on writes to the exact schema. If a second test user can see or change the first user’s task, stop the rollout, restrict access and follow the [private security reporting instructions](https://github.com/K3NKEN23/Eprovider-Documentation/blob/main/SECURITY.md). Keep customer data out of public issues.

## Local SDK connections

The browser checks whether the API permits the exact origin that served your app. `localhost` and `127.0.0.1` are different hosts. A different port also changes the origin.

1. In the browser's Network tab, check the `OPTIONS` request for the failing call. A 200 response alone does not grant access. Look for the matching `Access-Control-Allow-Origin` value and the requested method and headers.
2. In the correct project, the owner can open **Advanced → API Keys → Local development** and [approve the exact address](./QUICKSTART.md#allow-a-local-browser-app) for 24 hours. Check the expiry, project ID, schema, public anon key and sign-in. A successful preflight only permits the browser to try the request. The API checks the project again on each operation. Keep browser protections enabled and service keys out of the app.
3. After sign-in succeeds, use a built app in its own tab for the [offline test](./QUICKSTART.md#try-it). Check that a second session sees the saved change after reconnection. Keep the original tab and site data until all pending writes have synced.

See the [local test results](./QUICKSTART.md#local-apps-using-only-the-npm-client) for the environments checked.

## Workspace, MCP and preview

- **Missing tool** — Check the account, selected project and consent scope. Refresh the client’s tool list and compare it with [the connected reference](https://app.eprovider.site/eproviderdocu/reference/mcp-tools). Discoverability and permission to execute are separate.
- **Invalid arguments** — Use the exact wire name and validate the required fields against `tools/list`. For an update, preserve the complete reviewed function source. A rollback needs a real recorded version.
- **Empty editor or wrong preview** — Verify project and branch first. Check that the expected files exist, save, then restart the preview in the directory containing the app manifest. Read the first dependency or build error.
- **Works locally only** — Compare public build variables, routes, asset paths and allowed origins. Rebuild after changing build-time values. Keep secrets server-side.
- **Function fails** — Check method, role and request body. Compare the deployed version with the source. Check that required secrets are configured without copying values into logs.

## Deployment and rollback

Check the selected site, branch, build command, output directory and first failing build step. Confirm the intended release in deployment history. Open the URL in a clean session and repeat a small read and write. If necessary, return to a previously verified site release using the available rollback controls, then repeat the checks.

Site releases, workspace checkpoints, function versions and database migrations have different recovery procedures. Do not edit an applied migration to fix a checksum mismatch. Compare it with the original and plan a reviewed corrective migration. A workspace checkpoint cannot recover a deleted database row. For missing records, pause affected writes where possible and follow the [database recovery guide](./RECOVERY.md#request-a-recovery-review).

## Request help

Share a minimal reproduction using invented inputs, expected and observed behavior, UTC time, environment, status, redacted route and request ID through an appropriate support channel. Remove personal information from screenshots. For an end-to-end example, [run the Task Manager checks](https://app.eprovider.site/eproviderdocu/getting-started/quickstart).
