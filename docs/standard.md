# Scorpicor Design System — universal standard

SDS-001–014 preserve the established Academy rule identifiers, now framework-independent. The approved palette is the initial visual baseline. Consumers must verify applicability to their own features.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines), [IBM Carbon Design System](https://carbondesignsystem.com/). These are external references, not copied dependencies or claims of certification.

## Rules

| ID | Requirement |
| --- | --- |
| SDS-001 | Match the Scorpicor brand using the universal palette below. Use shared tokens for every route and state. Never communicate state by colour alone. |
| SDS-002 | Clear page title, hierarchical headings, persistent labels, readable copy. Use the existing system font stack and consistent type hierarchy. |
| SDS-003 | Use the shared 4px spacing scale (4/8/12/16/24px); default input height 48px, choice target at least 44px when layout permits, 12px between checkbox and wording. |
| SDS-004 | Use semantic buttons for actions and real links for button-styled navigation, explicit type for non-submit actions; disabled actions must be natively disabled, muted and not have an active hover. Busy buttons disable immediately with a progress indicator, plus a clear label. |
| SDS-005 | Use shared field primitives or equivalent native labelled controls. Disabled fields are unavailable and excluded from native form submission; read-only fields stay legible, focusable/copyable and submitted, unless the value belongs in plain text. Never use client state as an authorization boundary. |
| SDS-006 | Pair inline errors with the field via aria-describedby and aria-invalid, and provide an actionable message. Use status announcements; preserve values where safe. Do not expose identity existence or secrets in authentication errors. |
| SDS-007 | Use real links for navigation, clear headings and landmarks, avoid redundant text. Preserve application-specific role and access boundaries. |
| SDS-008 | Use restrained transform/opacity animations and honor prefers-reduced-motion. Pending indicators retain a text alternative; no transition: all. |
| SDS-009 | Check 320–375px narrow viewports and 1280px desktop; avoid horizontal page overflow and content clipping, allow long text to wrap. |
| SDS-010 | WCAG 2.2 AA target; semantic controls, visible focus, keyboard order, accessible names, contrast, and appropriately sized targets. Automated audits are not full accessibility certification. |
| SDS-011 | Loading, empty, error and success states must be explicit and actionable. Destructive actions require confirmation or undo; disabled and pending are distinct. |
| SDS-012 | Reuse shared primitives, review against the documented external guidelines, lint, test states and responsive geometry, run axe, and inspect real screenshots. Record failures and limitations. |
| SDS-013 | Group record lists such as members, access requests and feedback in native details with a labelled summary and visible count. Start collapsed on each fresh visit. Keep alerts and pending counts visible. Verify Enter/Space, focus, independent expansion and mobile layout. Keep working controls such as navigation, tool palettes and the active editing canvas available. |
| SDS-014 | Give the primary task the most space. Keep frequent actions within reach. Collapse secondary tools and record lists until needed. In editors, offer insertion at the intended position, show properties only for the selection, and return unused space to the canvas. Check hover, keyboard focus, touch, reduced motion and both sidebar modes. |

## Universal Scorpicor colours · SDS-001

The brand reference is [scorpicor.com](https://scorpicor.com/). Use navy for navigation, hero, footer and terminal areas. Use pale blue canvases, white panels, navy headings, slate body text and dark teal links for reading and editing.

| Role | Token | Colour |
| --- | --- | --- |
| Workspace | `--paper` | #EFF5FA |
| Card and field | `--surface` | #FFFFFF |
| Raised panel | `--surface-raised` | #F6FAFF |
| Text | `--ink` | #0A253C |
| Secondary text | `--muted` | #3E5870 |
| Divider | `--line` | #C6D9E7 |
| Link, light surface | `--accent` | #006B80 |
| Inverse canvas | `--navy` | #030B18 |
| Action and inverse emphasis | `--cyan` | #22E1ED |
| Text on cyan | `--on-accent` | #001522 |
| Secondary emphasis and tinted surfaces | `--accent-blue` | #0789FF |

Use navy text on cyan buttons. Reserve warning and error tokens for their semantic states. Use shared focus, disabled and read-only tokens. Keep labels or icons alongside state colours. Avoid page-specific brand overrides and legacy green accents.

Check both the main site's hero and its light content sections before changing the palette. Reconcile differences in the tokens and this rule together. Check keyboard focus, native selects, hover, selected, pending and disabled controls at desktop and mobile widths. Verify contrast against each actual background.

## Component inventory

The initial version provides CSS tokens, native control styling, semantic primary/secondary/danger variants, field wrappers, choices, status, panels, disclosures, and a workspace shell. The gallery demonstrates interactive states with plain HTML and JavaScript. Framework components may wrap these primitives while retaining native semantics. Do not add ARIA to replace an available native element.

See [SC-CSS-001](css-architecture.md) and [SC-LAYOUT-001](layout-standard.md). Follow [verification guidance](../CONTRIBUTING.md) on each change.
