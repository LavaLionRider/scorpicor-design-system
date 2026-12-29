# SC-LAYOUT-001 — Scorpicor application layout

- Use one shared workspace shell; route navigation descriptors must respect server policy where roles exist. Navigation visibility is not authorisation; each server route and mutation must enforce permissions.
- Expanded desktop sidebar (224px) and compact icon-only mode (72px) retain accessible names and visible focus. Persist only a layout preference; no identity, credentials or remote write. Fall back to in-memory behaviour if storage is blocked.
- At 760 CSS pixels and below, use a mobile Menu button and native modal drawer with labelled dialog, close control, Escape, focus restoration and containment. Close on navigation and desktop resize. Do not trap focus in a non-modal sidebar. Honour reduced motion.
- The shared workspace main owns 24px horizontal gutters on desktop, 16px on mobile, independent of sidebar state. Align page containers to that track, with readable content widths and no duplicate gutters.
- One main landmark and skip link. Use min-width-zero grid tracks and semantic links. Never hide page overflow to conceal layout defects. Test 320–375px and 1280px, expanded/compact states.
- Keep task-specific navigation distinct from global navigation. Use compact disclosures for secondary record lists and tools, not for critical alerts or primary controls. Keep a readable line length, allow flexible working areas, and avoid repeated headings, stacked margins and unnecessary columns.
- Use shared layout tokens and SC-CSS-001. No individual feature creates a competing global sidebar.
- Applications own actual navigation behaviour, route permission checks and storage policies. The gallery is a synthetic example, not an application auth implementation.

Verify keyboard and touch, modal closure and focus restoration, independent disclosures, geometry and axe, plus manual assistive-technology checks.
