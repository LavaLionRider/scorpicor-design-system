# SC-CSS-001 — Scorpicor CSS architecture

Keep one global stylesheet entrypoint imported once by the application root. Use the core `styles/index.css` directly or import it first from your own application entrypoint.

- Shared values live in tokens.css. Preserve spacing, typography, colours, radii and interaction state values. Opt in at the application root with `.sds-root`; inverse surfaces use `data-sds-theme="inverse"`. No app-specific selectors in tokens.
- Core native buttons, text-like inputs, selects, textareas, checks and radios are styled centrally. Hidden inputs, file inputs and specialised controls are not styled as text fields.
- Use native semantics and shared framework primitives when available. Native CSS is a presentation baseline, not a substitute for server validation or business behaviour.
- Use semantic variants: secondary default, `data-variant="primary"`, `data-variant="danger"` on buttons; links may use primary/secondary. Links navigate; buttons act. An unavailable navigation destination is not a disabled fake link.
- Define focus-visible, disabled, invalid, read-only, hover and pending states centrally. Native disabled prevents interaction; read-only values are submitted when named and remain legible. Indicate busy with text, native disabled and accessible status, and never use colour alone. Destructive styling does not replace confirmation/undo or authorisation.
- Keep layout/feature selectors in separate app styles. Avoid duplicated control rules, arbitrary page brand overrides and inline styles except for dynamic values.
- Low-specificity selectors allow consuming app components to compose the baseline. Maintain deliberate cascade order; avoid global overflow hiding. Test computed values and behaviour through the actual browser.
- Validate focused states in development and run full CI on the reviewed change; do not repeat equivalent CI for an unchanged merge.

```text
styles/
  index.css     # ordered imports
  tokens.css    # shared values and scoped inverse theme
  base.css      # semantics, typography and focus
  controls.css  # controls, feedback and motion
  layout.css    # shell, panel and shared positioning
```

See [adoption policy](adoption.md). This standard does not dictate a consuming application's backend, auth or framework.
