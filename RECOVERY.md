# Database backups and recovery

EProvider schedules an encrypted database backup every day and keeps the latest 14 completed copies. Operators can restore a snapshot into an isolated database to investigate missing data. This process leaves the live database in place. A project owner cannot use MCP to download or restore a platform backup.

## Request a recovery review

1. Check the [service status](https://eprovider.site/status) and confirm the project, environment and active filters. A permission or filter change can make records appear to be missing.
2. If data was deleted or overwritten, pause the affected writes where practical. Record the last known good time and the first observed problem in UTC.
3. Use [EProvider contact](https://eprovider.site/contact) to request a private review. Share the project reference, affected table names and approximate time privately. Keep personal data, credentials, dumps and tokens out of messages and public issues.

A review starts by checking ownership and whether a suitable snapshot exists. Operators can compare the recovered state with newer writes. Returning data to a live project requires a separate review of conflicts and approval. Recovery depends on the available snapshots.

## Coverage and limits

- **Database records.** Backups include PostgreSQL data, schemas, roles, grants and row policies. The system encrypts the database archive and role information before saving them. It authenticates both and reads the database archive offline before accepting a copy.
- **Timing.** The job checks hourly and at operator sign-in. It depends on the backup host, signed-in operator session and database service being available. Missed or failed runs can leave larger gaps. Retention counts completed copies, so additional manual backups can shorten the time window.
- **Separate assets.** Workspace files, uploaded objects and deployment bundles held outside the database need their own recovery process. Application encryption and signing keys must be available separately. A workspace checkpoint restores files only.
- **Host loss.** Current copies are local and depend on a protected operator key. Off-site recovery, continuous point-in-time recovery and a guaranteed recovery time or maximum data loss are outside the verified coverage.

## What we verified on 23 December 2026

| Environment | Checked | Result |
| --- | --- | --- |
| Isolated staging | Two disposable projects with separate owners and database roles | Both drills passed. The recovered project had two tasks at the snapshot. The source retained all three, including a task added afterward. |
| Isolated staging | Permissions, row policies and application keys | Both database logins succeeded. Both cross-project reads were denied. A row policy filtered the expected record and the identity sequence continued. Application checks used separately supplied test keys. |
| Isolated staging | Failure handling | A wrong backup key and a changed encrypted archive were rejected before recovery. A wrong application key failed to unlock protected credentials. Both temporary databases were removed. |
| Production | One direct capture and one full run through the installed scheduler | Both encrypted archives passed a second offline verification. An early repeat skipped creating another copy. The database reported healthy after the run. |

During rollout the scheduler initially could not access its working folder. After correcting the installation path, the full scheduled job and repeat check succeeded.

The latest small staging run took **1.87 seconds** to capture and verify the snapshot and **2.98 seconds** to restore and check the database structure. The restore timing includes starting a fresh database. It excludes later application checks and any live cutover. The exercise used the deployed application image, selected database migrations and synthetic data. It did not measure production recovery time.

[Read the dated results](./verification/recovery-2026-12-23.json) or [review the evidence index](./EVIDENCE.md). These are first-party observations. No customer database was restored in staging, no live database was replaced, and future scheduled runs have not been observed over a full retention period.
