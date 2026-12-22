# Contributing

We welcome feedback that improves EProvider's public documentation, developer examples, and product clarity.

## How you can contribute

- **Report documentation errors:** Open a GitHub issue using the documentation template if you spot broken links, outdated steps, or unclear explanations.
- **Suggest features:** Share workflow requests or integration ideas via the feature-request template.
- **Share integration examples:** Propose public starter patterns or client setup tips that do not contain private keys or customer data.
- **Report ordinary product issues:** Describe steps to reproduce using a disposable project and synthetic data.

## Keeping public information current

The [sync workflow](./.github/workflows/sync.yml) runs hourly and can be started from Actions on main. It reads three public sources without an EProvider account.

- [Published guide data](https://app.eprovider.site/eproviderdocu/public.json) supplies project defaults, the demo directory and video chapters.
- [Published announcements](https://supa.eprovider.site/platform-updates) supply up to three titles and dates. Editing or withdrawing a post updates the list on the next successful run. Public Git history can retain earlier text.
- [The MCP catalog](https://supa.eprovider.site/mcp/catalog) supplies the advertised count and revision. A revision change flags the dated tool reference for review. It cannot prove execution or change historical test results.

Keep manual text outside the sync markers. Run `node verification/sync-public.mjs --check` to verify the checked-in [snapshot](./verification/public-release.json) offline, or use `--check-live` to compare against production. Use `--sync` to regenerate and `node --test verification/sync-public.test.mjs` to test. Invalid or unavailable inputs stop publication. The job does not use EProvider credentials or accept arbitrary source URLs. Changes to tool descriptions, client verification, claims and research require review.

## What not to post publicly

- **Security vulnerabilities:** Never post security issues, exploit payloads, or bypass techniques in a public issue. Follow [SECURITY.md](./SECURITY.md) to request a private channel.
- **Credentials or private data:** Never include API keys, OAuth tokens, passwords, or customer records.

EProvider is a proprietary hosted platform. Contributing to this public transparency repository does not grant access to the private platform codebase.
