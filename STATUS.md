# EProvider service status

[Open the status page](https://eprovider.site/status) · [Read the JSON report](https://eprovider.site/status/data.json) · [Check from GitHub](https://github.com/K3NKEN23/Eprovider-Documentation/actions/workflows/availability.yml)

Monitoring began on 23 December 2026 UTC. The report displays its exact start and most recent observation. Earlier periods have no data. Anyone can check service status without signing in.

## What the page measures

| Service | Passing observation |
| --- | --- |
| Website | The public homepage returns the expected EProvider title and canonical URL. |
| App console | The sign-in page returns the application shell with a script reference. |
| Documentation | The public guide home loads with its expected title. |
| Platform API | The public health check reports success. |
| Database | The platform readiness check reports a successful database query. |
| File storage | The readiness check reports that configured storage is reachable. |
| AI connections | The MCP discovery document identifies the EProvider resource and an authorization server. |

These are narrow checks. A green result cannot verify a particular sign-in, project, assistant session, deployment or transaction. No customer credentials or customer content are needed.

## Uptime and incidents

One EProvider monitor samples public HTTPS endpoints once per minute. Select a service to see counts. The chart shows 60 minute, 24 hour, 30 day or 90 day intervals ending in the current UTC interval. The first and current intervals can be incomplete. Uptime is the number of passing checks divided by passing plus failed checks. A skipped minute or unknown dependency counts toward missing coverage and contributes nothing to the percentage. No completed checks means no percentage.

A failure affects the measurement immediately. Two consecutive failed minute checks on the same service open an incident starting at the first observation. The next passing observation closes it. A missing result cannot close an open incident. The history retains 90 UTC calendar days of resolved events and any older open events. Times describe observations, so the exact user impact can differ.

The page automatically refreshes while visible. After three minutes without a fresh report, treat current status as unknown. If the site or its monitor is unreachable, check the [external run history](https://github.com/K3NKEN23/Eprovider-Documentation/actions/workflows/availability.yml). GitHub schedules a separate read-only check twice an hour. Scheduling can be delayed or skipped. The workflow retries a failed target once. Its results do not change the page’s uptime or incidents. A failed workflow can also mean the checker itself had a problem.

The page shares hosting with EProvider. A host or network outage can leave a gap in the main report. The public history is first-party evidence, not an independent audit or an uptime guarantee. To repeat the external checks with Node.js 22, run `node verification/availability.mjs` at the root of this repository.

For an issue affecting only one project, see [Troubleshooting](./TROUBLESHOOTING.md). Include the service and UTC time in a [support request](https://eprovider.site/contact). Keep credentials, personal data and raw logs private.
