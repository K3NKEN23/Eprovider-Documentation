# Reporting a security concern

Use the [official EProvider contact page](https://eprovider.site/contact) to ask for a private reporting channel. Please do not file a public GitHub issue with vulnerability details or paste API keys, access tokens, user data, or private logs. If you accidentally shared a credential, revoke or rotate it first.

Provide a brief description, the affected public product surface, the approximate time and time zone, the expected behavior, and the impact you observed. Use a disposable project and synthetic data when possible. Do not access another account or project or disrupt the service. This document does not authorize testing, promise a bounty, or establish a response-time SLA.

## Access and approval

- MCP discovery lists tool descriptions; it does not grant access to projects or data.
- OAuth consent describes which projects and resource groups a connection may use. Project-scoped access is distinct from public discovery. Review your connection's actual permissions in EProvider.
- Disconnecting a grant in EProvider revokes that connection. Renewing a grant is not a substitute for reviewing its permissions.
- Review project creation and publishing separately. Do not rely on a client’s cached tool list to determine what a grant can execute.
- Treat Secret Cloud values as private. Never place service keys, OAuth tokens, or secrets in source code, support tickets, or AI chats.

Read the [official Security guide](https://app.eprovider.site/eproviderdocu/security) for current product details.

Never confuse access with approval to share data. The [tool guide](./MCP_TOOLS.md) flags actions that can expose private code or records, send to an external destination, change access or credentials, or alter a live release. Even an inspect-only action can return sensitive information. See [Privacy, terms, and policies](./PRIVACY_AND_LEGAL.md) for the distinction between the platform and connected clients.

## What we checked on 19 December 2026

The hosted service required sign-in for guide content. In isolated tests, a workspace grant could read its intended project and could not read outside the grant. Revocation stopped access. A second owner could not read another project's activity history. Public discovery metadata and read-only hints never grant permission.

[Review the controls checked, environments and limits](./verification/CHECKS_2026-12-19.md#what-did-the-access-checks-show).

## What this repository discloses

The [evidence notes](./EVIDENCE.md) describe what was checked, where, and with what limits. The reproducible checks use public discovery or synthetic inputs; they do not need customer accounts or tokens. This repository does not publish internal operational procedures, private incident evidence, or instructions for bypassing access controls. No independent audit is claimed.

The [security review scope](./AUDIT_SCOPE.md) lists the control areas reviewed and the assurance work still open.
