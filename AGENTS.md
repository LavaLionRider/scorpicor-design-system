# AI and human contributor rules

Read README.md, docs/standard.md (SDS-001–014), docs/css-architecture.md and docs/layout-standard.md before making UI changes.

- Use the canonical tokens and semantic variants. Do not override the universal palette without a documented proposal.
- Prefer native HTML semantics, accessible names, keyboard access, persistent labels, explicit states and responsive layouts. Keep the primary task prominent.
- Use one stylesheet entrypoint; keep app-specific CSS and behaviour in the consuming app, not in this core.
- No credentials, customer information, private source links or real production data in public issues, fixtures, docs or screenshots. Do not copy unreviewed assets or third-party code.
- Maintain compatibility where possible; document breaking changes and leave consumer migration to separately reviewed work. Never modify or deploy consuming applications from a design-system change.
- Verify focused tests, screenshots, narrow and desktop geometry, keyboard/focus and axe. Report limitations honestly. Automated results are not WCAG certification.
- Use feature branches and review pull requests. Never merge, deploy or publish packages without explicit maintainer approval.
