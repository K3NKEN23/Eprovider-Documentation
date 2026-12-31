# MCP tool catalog: what each tool does

This guide accompanies the [165-tool anonymous snapshot](./tools.json), reviewed on **2026-12-31**. Names match what the public server advertised. Each call still depends on consent, project access, plan and runtime availability. Review results before sharing them. For evidence and open checks, see the [security review scope](./AUDIT_SCOPE.md).

**Impact labels** describe what to expect if an authorized call succeeds, not security classifications or OAuth scopes. **Inspect** means the primary purpose is to return information; results can contain private data, logs, or code. **Manage** means it can change settings, data, or session state. **Sensitive** means use extra care: the action can handle credentials, grant temporary access, transfer information, send messages, execute code, delete data, or change what is live. Confirm the destination and intended impact before consequential actions. The public inventory omits internal enforcement details and experimental tools.

## Updates for existing connections

These additions use your current project permissions. The rows in the dated public snapshot below cover anonymous discovery. Authenticated-only operations are described separately here. [Read the browser results](./verification/README.md#automatic-tool-access-checks) or [open the hosted tool reference](https://app.eprovider.site/eproviderdocu/reference/mcp-tools).

<!-- sync:mcp-reference -->
### Ask how many read-only tools need no inputs

Eligible assistants now receive a tool access summary through ordinary catalog reads.

Ask how many tools your project connection offers, how many are marked read-only and how many of those need no inputs. The assistant can use an existing catalog read without a manual refresh or a replacement key. If your client asks for approval, check the project and the requested action.

Look for `tool_access_summary` in `discover_tools`, `get_platform_capabilities` or `documentation_read` for `reference/mcp-tools`. If your client lists `get_tool_access_summary`, you can also call it directly with no arguments. The three counts are `active`, `readOnly` and `readOnlyWithoutRequiredInputs`.

The server counts active descriptors visible to the selected project. Read-only uses `readOnlyHint`. No required inputs means the top-level schema has no required fields. Conditional checks and runtime restrictions may still apply.

The summary requires discovery, capabilities and the summary itself to be available to your connection. Paused tools are excluded. A compact unchanged result can omit the summary. A read-only hint never grants permission to act.

### Count tools by access and required fields

Use the existing `discover_tools` search for a tool inventory or input summary.

Set `query` to `tool inventory` for active, read-only and other active counts. Use `tool input summary` for counts with and without required fields. Read `catalog_report` in the structured result or JSON text. Supported queries are listed in `mcp_updates.catalogReports` on the capabilities response.

The two reports count different groups. You cannot work out how many read-only tools need no inputs by subtracting one total from the other.

### Review actions before making changes

Six existing reads can return permission-specific information under `permission_ops`.

Use `get_platform_capabilities` for advertised and paused tools. Use `discover_tools` with one to eight exact names to check inputs. Ask `documentation_read` for one named tool to see its review steps. These lookups do not run the named action or approve it.

`workspace__get_file_metadata` reports whether a checksum is available. `list_tables` distinguishes approximate row counts from missing estimates. `deployment_list` summarizes only the returned page of deployments. Verify the public site separately.

Each read still requires its own permission. A file edit still needs authorization and a current checksum. An absent field can mean that a feature is unavailable or a permission is missing.

### Check what your current connection can see

Read the current project catalog and available guide revisions through existing tools.

Check the project with `get_mcp_connection_status` before editing. An assistant can then read `get_platform_capabilities` or the `reference/mcp-tools` page through `documentation_read`. Look for `mcp_updates` in the structured result or the JSON text. Connection status and discovery can carry the same information under `_meta` in `eprovider.site/updates`.

An older client may hide metadata or keep a cached list. A working connection can still return new information. Replacing a key does not control which tool names an assistant loads.
<!-- /sync:mcp-reference -->

## Current execution limits

MCP database backup and restore remain disabled. The [automated database backup service](./RECOVERY.md) runs separately under operator control. A file checkpoint cannot recover database records. MCP test execution and archive replacement are restricted to isolated test fixtures. Console imports, validation and readiness checks are separate operations. Read the [hosted reference](https://app.eprovider.site/eproviderdocu/reference/mcp-tools) and check current platform policy before relying on a tool.

## Discovering tools and guides

This snapshot records the anonymous catalog. A connected assistant may expose a subset, cache older tool definitions, or load tools on demand. If a guide is missing, compare the [public revision](https://supa.eprovider.site/mcp/catalog) with your client’s discovery results, check the selected connection and refresh its tools. Keep the original project permissions in place.

Guide selection depends on the client. An assistant can load a matching guide directly when the task is clear. When the category is unclear it can first request the guide list. Reading a guide grants no extra access.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `discover_tools` | Inspect | Finds relevant tools within the current permissions. A focused code question may also return a source lookup in the same reply. |
| `skills_list` | Inspect | Lists available guide names and descriptions so the assistant can identify a relevant guide. |
| `skills_read` | Inspect | Retrieves a named guide, such as a frontend design, security review or documentation guide. |

### Design guides

**Availability on 31 December 2026.** The hosted `skills_read` schema advertises 14 guides, including nine for design. These guides use the existing two skill tools. Check the tools on your authorized connection before requesting a guide.

| What you can ask | Guide | What to look for | Availability |
| --- | --- | --- | --- |
| “Make the menu feel faster when I close and reopen it.” | `emil-design-eng` | Immediate feedback, timing and interruption | Hosted |
| “Make this sheet follow my finger and settle naturally.” | `apple-design` | Gesture control, cancellation and keyboard alternatives | Hosted |
| “Audit checkout on a phone before editing anything.” | `impeccable` | Ranked issues, affected steps and a way to reproduce them | Hosted |
| “Give my photo portfolio an editorial identity.” | `design-taste-frontend` | Type, image direction and composition | Hosted |
| “Improve the layout of the existing shop.” | `web-design` | Product hierarchy, reading order and responsive layout | Hosted |
| “Keep the form values if the request fails.” | `frontend-design` | Component state and recovery | Hosted |
| “Fix keyboard navigation in the booking flow.” | `ux-ui-design` | Focus, feedback and task completion | Hosted |
| “Choose accessible charts for daily revenue.” | `ui-ux-pro-max` | Theme tokens, chart choice, units and text alternatives | Hosted |
| “Build a new landing page for a bakery.” | `hallmark` | A clear opening, real evidence and an action that works | Hosted |

The other five guides are `security-review`, `system-design`, `backend-design`, `documentation` and `release-verification`.

#### Check your connection

1. Inspect `tools/list` for `skills_list` and `skills_read`. The latter advertises guide names in `inputSchema.properties.name.enum`. A client may cache or filter the list.
2. On an authorized connection, call `skills_list` with `{}` for titles, descriptions, resource URIs and revisions. If you know the relevant name, go directly to `skills_read` with arguments such as `{"name":"impeccable"}`.
3. Read only what the task needs. Clients with resource support can use the returned URI. The revision identifies the returned Markdown, so a client can compare it with a cached copy.
4. Ask for a specific check, such as what happens when a slow save fails. Inspect the tool history to see whether the assistant read a guide. A selection hint alone cannot establish that it used one.

If a guide is absent, refresh discovery and use an available alternative such as `web-design` for page planning. A list-only connection can see descriptions without permission to read a guide. Keep project permissions limited to the task. Guide access grants no additional permission to edit, publish or access data.

**If ChatGPT lists a guide but rejects its name**, open **Settings → Plugins → EProvider → Refresh tools** when that option is available. Wait for the refresh confirmation, then start a new chat and retry the same request. This refreshed the available guide names in the tested connection without changing its permissions. If project access is missing, check the authorized project separately.

#### What the design guides cover

The updated guides start from the actual project and its primary task. They ask the assistant to preserve working flows, use substantiated copy and appropriate assets, and check the result on phone and desktop with a keyboard and reduced motion. They also ask it to distinguish observed behavior from checks it could not run.

For example, a booking form that loses a date after a failed request needs a recovery fix. Keep the selected date, place the error beside the relevant control and offer a retry. Verify the retry creates only one booking. A broader redesign would need a separate brief.

When an authorized connection offers `design_goal`, an assistant can request guidance on its first `get_project_context`, `workspace__read_file` or `workspace__get_tree` call. Choose one goal for the task. A checkout animation can use the paired goal below. Omit the field for ordinary reads. The connection needs permission for both the read and the guidance.

| Optional goal | Guidance |
| --- | --- |
| Dashboard or design tokens (`dashboard_or_tokens`) | UI UX Pro Max |
| New page or storefront (`new_page_or_storefront`) | Hallmark |
| Buttons or motion (`button_or_motion`) | Emil Design Engineering |
| Pricing or checkout (`pricing_or_checkout`) | `ux-ui-design` |
| Animated pricing or checkout (`pricing_with_motion`) | `ux-ui-design` and `emil-design-eng` |
| Gesture or spring (`gesture_or_spring`) | Apple Design |
| Interface review (`ui_review`) | Impeccable |
| Art direction (`art_direction`) | Design Taste Frontend |

The earlier Claude web test covered the choices available at the time. If a new option is missing, refresh the EProvider connector's tool list and start a fresh chat. [See the hosted client results](./verification/CHECKS_2026-12-19.md). Confirm the answer against the actual project, especially when a template overrides shared defaults.

The standard MCP path supplies selection hints. The experimental ACE path can also match a short task description to up to two permitted guides. See [test scope](./EVIDENCE.md) for the distinction between server checks and assistant behavior.

#### Design references

The hosted design guides draw on these five revisions. They ship as EProvider-authored Markdown. The server reads them locally without fetching or executing upstream files.

- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/babcba7506f82f64221d38b2899698dcd046bced) informed theme roles, accessibility and chart selection.
- [Taste Skill](https://github.com/leonxlnx/taste-skill/tree/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb) informed art direction, image crops and product-specific writing.
- [Emil Kowalski’s skills](https://github.com/emilkowalski/skills/tree/82d613b20ae1ef6e8c1951232d8f8edabf784f95) informed motion feedback, gesture handling and interruption tests.
- [Hallmark](https://github.com/nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92) informed new-page composition and how evidence supports a visitor's decision.
- [Impeccable](https://github.com/pbakaus/impeccable/tree/28f5b646621cecfd9b632d0064ca1f1bd9cb5076) informed task-based critiques, responsive checks and prioritizing fixes.

## Project and platform context

These tools help an assistant understand which project it is working on and what is supported before it proposes changes. They do not grant additional project access.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `api__list_endpoints` | Inspect | Lists documented EProvider API endpoints by service or audience. |
| `api__resolve_endpoint` | Inspect | Looks up the canonical address for a documented API operation. |
| `clear_project_selection` | Manage | Clears the session's explicit project choice and returns to its default. |
| `configure_public_api_key` | Sensitive | Rotates the project’s public anonymous key and configures the frontend. The old key stops working. Check ownership and the key rotation consent before use. |
| `create_project` | Manage | Requests or creates an empty personal project according to the owner's consent choice. |
| `documentation_read` | Inspect | Reads public platform guides or paginates the connection's live MCP tool reference. |
| `get_current_project` | Inspect | Shows the project currently selected for the connection. |
| `get_engineering_standards` | Inspect | Fetches EProvider's coding and architecture guidance. |
| `get_mcp_connection_status` | Inspect | Reports connection status and selected project identity for the active MCP session. |
| `get_platform_capabilities` | Inspect | Summarizes platform support and limitations; not a live entitlement check. |
| `get_project_config` | Inspect | Returns app connection metadata for the authorized project. |
| `get_project_context` | Inspect | Summarizes the project's architecture, data model, functions, and deployment state. |
| `get_project_setup_status` | Inspect | Indicates whether the connection is ready for project work or needs initial setup. |
| `list_projects` | Inspect | Lists projects visible to the connection, not every project on the account. |
| `project_get_handover_summary` | Inspect | Summarizes project status and decisions for the next developer or assistant. |
| `search_projects` | Inspect | Searches the connection's authorized project list. |
| `select_project` | Manage | Selects an already-authorized project for subsequent session work. |
| `validate_project_connection` | Inspect | Checks supported project connection components and reports their observed status. |
| `workflow_get_guidance` | Inspect | Recommends next steps based on app type and available evidence; does not execute them. |
| `security_scan_project` | Inspect | Reports possible project security issues. A clean result is not a certification. |

## Database and migrations

Typed row tools handle everyday data work. Migration tools separate review from schema changes. Check the [current execution limits](#current-execution-limits) before planning recovery.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `database_create_backup` | Sensitive | Disabled. Reserved for database snapshots. |
| `database_restore_backup` | Sensitive | Disabled. Reserved for restoring a verified database backup. |
| `delete_rows` | Sensitive | Deletes matching rows in the authorized table. |
| `describe_table` | Inspect | Returns table structure and key relationships. |
| `insert_row` | Manage | Adds a row to an authorized table. |
| `list_tables` | Inspect | Lists project tables and estimated row counts. |
| `migration_apply` | Sensitive | Applies a reviewed migration draft when the execution policy permits it. |
| `migration_convert` | Inspect | Suggests a tenant-compatible rewrite of an external SQL migration. |
| `migration_discard_draft` | Manage | Removes an unapplied migration draft. |
| `migration_history` | Inspect | Lists the project's migration drafts and recorded application states. |
| `migration_import` | Manage | Registers existing migration content as a reviewable draft. |
| `migration_preflight` | Inspect | Checks migration policy without executing SQL. |
| `migration_propose` | Manage | Saves a new migration draft for review without applying it. |
| `migration_rollback` | Sensitive | Requests a recorded migration reversal when a rollback is defined and allowed. |
| `migration_validate` | Inspect | Checks a candidate migration for syntax and tenant policy compatibility. |
| `run_sql` | Sensitive | Runs a restricted project SQL operation when enabled; prefer typed data tools. |
| `select_rows` | Inspect | Reads rows from an authorized table; results can contain private data. |
| `update_rows` | Manage | Changes existing rows in an authorized table. |

## Edge Functions, app auth, and secrets

Functions run project backend logic. App-user authentication is separate from platform sign-in. Secret metadata is distinct from secret values; protect any new credentials returned by credential management.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `create_function` | Manage | Registers a new Edge Function and its source. |
| `create_secret` | Sensitive | Adds private configuration to a function's secret store. |
| `delete_function` | Sensitive | Removes a function and its associated version history and resources. |
| `delete_function_secret` | Sensitive | Removes a function-specific secret; dependent code may stop working. |
| `delete_secret` | Sensitive | Removes a project-wide secret. |
| `deploy_function` | Sensitive | Builds and activates a version of an Edge Function. |
| `enable_tenant_auth` | Manage | Sets up end-user authentication for the project. |
| `generate_project_keys` | Sensitive | Issues or rotates project API credentials, which must be handled privately. |
| `get_function` | Inspect | Shows function metadata and source for review. |
| `get_logs` | Inspect | Reads recent execution logs for a function. Handle them as private. |
| `list_functions` | Inspect | Lists the project's Edge Functions. |
| `list_secrets` | Inspect | Lists project secret metadata, not secret values. |
| `rollback_function` | Sensitive | Restores a previously deployed function version as active. |
| `rotate_project_secret` | Sensitive | Re-encrypts an existing project secret without returning its value. This does not replace the original provider credential. |
| `rotate_secret` | Sensitive | Re-encrypts a function-scoped secret without returning its value. |
| `set_secret` | Sensitive | Creates or replaces a project secret for authorized backend use. |
| `tenant_auth_status` | Inspect | Shows whether end-user authentication has been provisioned for the project. |
| `update_function` | Manage | Saves new function source without deploying it. |
| `update_project_secret` | Sensitive | Replaces the value of an existing project secret. |
| `update_secret` | Sensitive | Replaces the value of an existing function-specific secret. |

## Deployment and tests

Inspecting a workspace, queuing a preview, and making a release live are different actions. A preflight report is not evidence that a test or build actually ran.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `deployment_artifacts` | Inspect | Reports artifact checks for missing or unsuitable build output. |
| `deployment_cancel` | Manage | Requests cancellation of a queued or running build. |
| `deployment_create_site` | Manage | Reserves a site name for the project. |
| `deployment_deploy` | Sensitive | Queues a project build for the selected deployment target, subject to publish policy. |
| `deployment_events` | Inspect | Shows recorded deployment phases and outcomes. |
| `deployment_explain` | Inspect | Summarizes the observed deployment result and suggests next steps. |
| `deployment_get` | Inspect | Shows the status and recorded details of one deployment. |
| `deployment_inspect` | Inspect | Checks repository structure and likely build requirements. |
| `deployment_list` | Inspect | Lists recent deployments for the project. |
| `deployment_list_sites` | Inspect | Lists the production site reserved for the project, if any. |
| `deployment_logs` | Inspect | Returns deployment logs; handle them as private. |
| `deployment_manifest` | Inspect | Shows recorded framework, build plan, and artifact information. |
| `deployment_plan` | Inspect | Returns a proposed build plan with warnings and blockers. |
| `deployment_preflight` | Inspect | Reports whether policy permits the next step without running the build or tests. |
| `deployment_promote` | Sensitive | Makes an eligible release live when policy and approval allow it. |
| `deployment_releases` | Inspect | Lists available site releases and identifies the active one. |
| `deployment_rollback` | Sensitive | Makes a previous eligible release live again. |
| `deployment_status` | Inspect | Reports deployment service and job state. |
| `deployment_validate_production` | Inspect | Reports production readiness and checks that lack evidence. |
| `testing_run_suite` | Sensitive | Isolated fixture only. Requests execution of an approved test suite. |

## Tracing code and history

The 31 December public catalog offers `callers`, `callees`, `definition`, `impact` and `trace`. Discovery offers `summary` and `full` for `guide_detail`. The extra views, topic excerpts and grouped diagnostics in the [V2 pilot](./verification/CODEMAP_2026-12-30.md#codemap-v2-and-ace-v2-pilot) remain experimental.

Ask “Who calls checkout?” when you know a function name. An authorized assistant can call `workspace__code_map` with `{"symbol":"checkout","view":"trace"}` or reuse the `code_map` returned by `discover_tools`. Caller lookups can include database links in the same pass. See the [OUTFIELD client results and limitations](./verification/CODEMAP_2026-12-30.md).

When present, `source_check.status` reports whether names match the listed lines in the indexed snapshot. For a read-only question, cite the checked definition, callers and database routine when the trace is complete. For a partial result, a missing check or `more: true`, inspect the missing evidence. Use `path` or `under` to narrow an ambiguous name. Read the current file before editing.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `workspace__code_map` | Inspect | Finds definitions, direct callers, callees and possible effects of a change. A trace can link frontend calls to routines in saved migrations. |
| `workspace__code_history` | Inspect | Shows the outer line ranges that changed between neighboring saved versions of a workspace file. |
| `github__get_file_history` | Inspect | Lists commit IDs and dates from the last synced linked branch. Requires both workspace history and Git access. |

Even a `locations_checked` result can miss dynamic calls. Static analysis cannot confirm which functions or migrations are deployed. History can be incomplete after renames or before a branch sync.

## Workspace, GitHub, and imports

**Choosing a workspace read.** For a known file, call `workspace__read_file` directly. For an ordinary root listing, recognized ChatGPT and Claude OAuth connections start at depth one. Eligible Gemini connections now use this default too. A directory with `children_listed: false` may contain files. Supply a path or explicit depth to expand the listing. The automatic depth applies when path, depth and design goal are omitted.

Both read tools accept `read_mode`. Use `compact` for lighter results or `full` to restore legacy metadata, default recursion and text. Other clients keep their previous defaults. ChatGPT receives the full file in `structuredContent.content`. Claude also receives a complete text representation. A client that only sees a pointer should retry with `read_mode: "full"`. Project authorization stays the same in either mode. [See production measurements](./verification/READS_2026-12-19.md).

Workspace tools operate on project files. File edits and preview actions may change project state. GitHub export is an external transfer, and archive replacement can replace many files at once.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `github__detect_divergence` | Inspect | Checks whether the workspace and linked repository have independently changed. |
| `github__export_repo` | Sensitive | Exports the workspace to an authorized GitHub repository. Review the destination and visibility first. |
| `github__pull` | Sensitive | Imports a linked branch into the workspace. Review the recovery checkpoint and whether files will be merged or replaced. |
| `github__push` | Sensitive | Pushes workspace changes to a linked branch after checking its current revision. A changed remote revision requires another review. |
| `github__sync` | Sensitive | Checks divergence, synchronizes one-sided changes and stops if both sides have changed. |
| `github__get_link` | Inspect | Shows which GitHub repository is linked to the project. |
| `github_import_repository` | Sensitive | Synchronizes code from the linked repository into the project workspace. |
| `scaffold_eprovider_folder` | Inspect | Returns a suggested project layout without writing it. |
| `workspace__acquire_lock` | Manage | Takes an editing lock to coordinate changes. |
| `workspace__analyze_import_compatibility` | Inspect | Reports likely app structure and compatibility concerns without running a build. |
| `workspace__apply_template` | Manage | Adds files from a supported starter template. |
| `workspace__check_deployment_readiness` | Inspect | Reports structural deployment blockers without building the app. |
| `workspace__copy` | Manage | Copies a file to a new workspace path. |
| `workspace__create_checkpoint` | Manage | Saves a workspace checkpoint for later recovery. |
| `workspace__create_directory` | Manage | Creates a folder in the project workspace. |
| `workspace__create_file` | Manage | Creates a new workspace file. |
| `workspace__delete_checkpoint` | Sensitive | Removes a saved recovery point without deleting active workspace files. |
| `workspace__delete_directory` | Sensitive | Removes a workspace directory and, when requested, its contents. |
| `workspace__delete_file` | Sensitive | Deletes a workspace file. |
| `workspace__discover_tests` | Inspect | Identifies likely test suites without executing project code. |
| `workspace__duplicate` | Manage | Creates a copy of a file next to the original. |
| `workspace__file_exists` | Inspect | Checks whether a file or folder exists. |
| `workspace__get_diagnostics` | Inspect | Summarizes current build, type, and runtime diagnostics. |
| `workspace__get_file_metadata` | Inspect | Shows basic file size and version information without returning its contents. |
| `workspace__get_history` | Inspect | Lists recorded workspace or file revisions. |
| `workspace__get_info` | Manage | Shows workspace metadata and can initialize a missing workspace. |
| `workspace__get_logs` | Inspect | Reads development-preview logs for troubleshooting. |
| `workspace__get_operations` | Inspect | Lists recent workspace actions and outcomes. |
| `workspace__get_preview_status` | Inspect | Checks the preview state without starting it. |
| `workspace__get_project_context` | Inspect | Reports likely app roots, framework, and backend dependencies without executing source. |
| `workspace__get_tree` | Inspect | Shows the workspace file and folder hierarchy. |
| `workspace__list_checkpoints` | Inspect | Lists saved workspace recovery points. |
| `workspace__list_locks` | Inspect | Shows active coordination locks in the workspace. |
| `workspace__list_sessions` | Inspect | Shows active editor or assistant sessions for the project. |
| `workspace__list_templates` | Inspect | Lists the starter templates available to the workspace. |
| `workspace__move` | Manage | Moves a file to another workspace location. |
| `workspace__read_file` | Inspect | Returns authorized file contents; they may contain private project material. |
| `workspace__release_lock` | Manage | Releases an editing lock held by the caller. |
| `workspace__rename` | Manage | Renames or moves a workspace file. |
| `workspace__restart_preview` | Sensitive | Restarts the workspace development server and can execute project code. |
| `workspace__restore_checkpoint` | Sensitive | Restores files from a previous workspace checkpoint. |
| `workspace__search` | Inspect | Finds workspace paths matching a search. |
| `workspace__start_preview` | Sensitive | Starts or reuses a development preview that may execute project code. |
| `workspace__stop_preview` | Manage | Stops the development preview without deleting workspace files. |
| `workspace__update_file` | Manage | Saves new contents to an existing workspace file. |
| `workspace__upload_file` | Manage | Saves supplied file content into a new workspace file. |
| `workspace_import_archive` | Sensitive | Isolated fixture only. Replacing files requires a validated archive and recovery point. |
| `workspace_validate_archive` | Inspect | Examines an archive and reports compatibility and safety checks without importing it. |

## Storage

Storage links can carry temporary access. Treat both upload and download links as private and share them only with the intended recipient.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `storage_create_bucket` | Manage | Creates a private bucket for project files. |
| `storage_delete_bucket` | Sensitive | Removes a project bucket only when it is empty. |
| `storage_delete_object` | Sensitive | Removes an object from project storage. |
| `storage_list_buckets` | Inspect | Lists project buckets and their configured limits. |
| `storage_list_objects` | Inspect | Lists objects in an authorized project bucket. |
| `storage_sign_download` | Sensitive | Issues temporary download access to an eligible stored file. |
| `storage_sign_upload` | Sensitive | Reserves an upload and issues temporary upload access; it does not transfer the file by itself. |
| `storage_usage` | Inspect | Shows measured storage use and the project's applicable quota. |

## Email and webhooks

These tools connect projects to external recipients or endpoints. Review recipients, destinations, and event data before sending or enabling delivery.

| Tool | Impact | Purpose |
| --- | --- | --- |
| `check_email_health` | Inspect | Checks whether the configured email service responds. |
| `email_confirm_sender` | Manage | Confirms ownership of a configured sender before enabling sending. |
| `email_connect` | Manage | Configures a project sender when the feature is available. |
| `email_connect_domain` | Manage | Attaches a sending domain and returns its verification requirements. |
| `email_delete_template` | Manage | Removes a saved email template. |
| `email_disconnect` | Manage | Turns off project email sending. |
| `email_domain_status` | Inspect | Shows the sending domain's verification state. |
| `email_get_config` | Inspect | Shows sender configuration, verification, and sending usage. |
| `email_list_logs` | Inspect | Lists recorded email activity and delivery results; may include recipient information. |
| `email_list_templates` | Inspect | Lists the project's saved email templates. |
| `email_save_template` | Manage | Creates or updates a reusable email template. |
| `email_verify_domain` | Manage | Checks ownership records and updates the sending domain's verification status. |
| `email_verify_sender` | Sensitive | Sends a verification message to the configured sender. |
| `get_email_status` | Inspect | Looks up a previous message's recorded delivery status. |
| `send_email` | Sensitive | Sends a transactional message from the project's verified sender. |
| `send_email_template` | Sensitive | Sends a message using a saved template and supplied data. |
| `send_otp` | Sensitive | Sends a one-time-code email through the project's email service. |
| `webhooks_create` | Sensitive | Registers an external event destination and issues a signing secret. |
| `webhooks_delete` | Sensitive | Removes a webhook and its delivery history. |
| `webhooks_deliveries` | Inspect | Shows recorded delivery attempts and failures. |
| `webhooks_list` | Inspect | Lists project webhook endpoints and their latest delivery state. |
| `webhooks_list_event_types` | Inspect | Lists the event types available for subscription. |
| `webhooks_replay` | Sensitive | Schedules another attempt for a recorded delivery. |
| `webhooks_rotate_secret` | Sensitive | Replaces a webhook signing secret and issues the new credential. |
| `webhooks_update` | Sensitive | Changes a webhook destination, event subscriptions, or enabled state. |
