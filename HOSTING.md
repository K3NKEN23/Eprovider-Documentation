# Hosting checks and linked project examples

## How hosted sites adopt a stricter content policy

Content Security Policy (CSP) tells the browser which scripts, styles and network connections a page may use. An enforced rule can block a request. A report-only rule records what would be blocked. A page can have both kinds of rules.

On 20 December 2026, 22 of 37 sites in one rollout group had a reviewed strict policy. The other 15 kept the stricter rules in report-only mode. This is a release snapshot. It does not measure coverage across all EProvider projects.

### Check your own release

1. Open the published URL in a fresh browser session. In Developer Tools, open Network, reload and select the HTML document.
2. Compare the Content-Security-Policy and Content-Security-Policy-Report-Only response headers. A baseline policy can coexist with a stricter trial policy.
3. Try sign-in, reload, sign-out, data changes and any checkout in a test environment. Verify forms, images, maps and API responses. Check another test account cannot see private records.
4. If an asset fails, compare the console message, the blocked resource type and the network status. A missing API route or denied permission needs a separate fix. Keep tokens, cookies and private URLs out of reports.
5. Recheck after deploying new HTML or scripts. A reviewed policy is tied to the tested release. Keep the previous working release available until the new one passes.

The linked Calendar, Notepad and Task Manager examples use project-specific integration functions. Shared sign-in and synchronization need explicit setup. Connecting an assistant does not link unrelated projects. Some returning users of these examples may need to sign in again.


## What the linked example demonstrates

The three example projects have separate data. With a shared, authorized session, a user created a task with a due date in Task Manager. It appeared in Calendar Studio. Moving it three days in Calendar updated the date in Task Manager. A saved note was available after signing out and back in through another app. A separate account could not see the first account's test records.

If you're building a similar integration, document which project owns the identity, how existing accounts are verified and which records each project may access. Test logout, failed links, simultaneous edits and account changes before publishing. An assistant's OAuth grant and an app user's session serve different purposes.

## Release evidence · 20 December 2026

| Check | Result | Boundary |
| --- | --- | --- |
| Rollout | 18 previously enforced plus 4 newly enforced | 22 out of the original 37 reviewed sites |
| Staging | 40 automated tests plus 39 response checks passed | Isolated services and synthetic data |
| Linked apps | 23 API requests passed across two test accounts | Includes private data separation, update, synchronization, deletion and logout |
| Forum | Created a profile, published a draft and reloaded a comment | Authenticated writes in staging only |
| Public delivery | 40 documents and 23 script references matched | Includes three additional documents, not 40 separate sites |
| Live browser | Sign-in controls rendered on the four promoted sites | Public loads only, no new production accounts or purchases |

A staging signup limit temporarily interrupted account linking. The linked flows passed after the isolated service restarted and accounts were provisioned. The stricter policies stayed in report-only mode on 15 sites with unresolved script or application errors, missing sandbox integrations or incomplete workflows such as checkout. These results are first-party checks of specific releases, not an independent security audit.

[Connect your assistant](./CONNECT_AI.md) · [Task Manager tutorial](./QUICKSTART.md) · [Report a concern](./SECURITY.md)
