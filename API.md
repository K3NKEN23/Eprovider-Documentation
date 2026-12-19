# Task Manager API

Use this reference with the [Task Manager quickstart](https://app.eprovider.site/eproviderdocu/getting-started/quickstart). It covers ten operations used by that app. For console management and other services, see the project’s **API Docs**.

[Download OpenAPI 3.0.3](https://raw.githubusercontent.com/K3NKEN23/Eprovider-Documentation/main/openapi.json) · [Generator](https://github.com/K3NKEN23/Eprovider-Documentation/blob/main/verification/generate-api.mjs)

## Base URL

`https://supa.eprovider.site`

Use the project UUID for `{id}` and the public slug for `{projectSlug}`. Send JSON bodies with `Content-Type: application/json`.

## Headers

Use the project's public key in `apikey`. **Bearer** means `Authorization: Bearer <tenant-access-token>`. The headers below describe the tutorial requests. The Edge Function uses an authenticated role.

| Request | Headers used | Result |
| --- | --- | --- |
| `POST /projects/{id}/auth/signup` | apikey | Create an app account |
| `POST /projects/{id}/auth/login` | apikey | Start a session |
| `GET /projects/{id}/auth/user` | Bearer | Read the signed-in user |
| `POST /projects/{id}/auth/refresh` | apikey | Rotate a refresh token |
| `POST /projects/{id}/auth/logout` | apikey | Revoke the supplied refresh token |
| `POST /rest/tasks` | apikey + Bearer + Content-Profile + Prefer | Create one task |
| `GET /rest/tasks` | apikey + Bearer + Accept-Profile | Read by task ID |
| `PATCH /rest/tasks` | apikey + Bearer + Content-Profile + Prefer | Edit one matching task |
| `DELETE /rest/tasks` | apikey + Bearer + Content-Profile + Prefer | Delete one matching task |
| `POST /functions/v1/{projectSlug}/task-summary` | apikey + Bearer | Summarize the supplied rows |

## Accounts and sessions

Signup and login take `email` and `password`. The session includes `access_token`, `refresh_token` and `user`. GET current user takes only the app user’s Bearer token. Sending a key alone returns 401. Supply `refresh_token` in the JSON body for rotation and logout. A replaced refresh token cannot start a new session.

## Read and write tasks

Use the project schema for both profile headers. On writes set `Prefer: return=representation`. Supply the signed-in user's `user_id` and a `title` of 1–180 characters. Set `status` to `Backlog`, `In progress` or `Done`. Optional fields include `details`, `priority` and `due_date`.

Append `?id=eq.<task-uuid>` on GET, PATCH and DELETE to target the test record. An empty array can indicate a mismatched filter or a row policy. Check the row count and the owner. A delete can return 204 without a body.

## Edge Function

POST a JSON object with a `rows` array of up to 500 authorized task records. The returned `summary` counts overdue, open and completed work in those records. An empty array is valid. The report does not fetch the entire database.

## Scope and verification

The generator checks method and path against the [public endpoint catalog](https://supa.eprovider.site/platform/api-endpoints). Header, body and response definitions are maintained alongside the [two-account test](https://github.com/K3NKEN23/Eprovider-Documentation/blob/main/verification/task-manager.mjs). This is a scoped contract for the tutorial, not a complete platform specification. [Troubleshoot a failed request](https://app.eprovider.site/eproviderdocu/resources/troubleshooting).
