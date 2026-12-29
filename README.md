# Scorpicor Design System (SDS)

The universal design system for the Scorpicor ecosystem, defining shared UI components, design tokens, layout standards, accessibility requirements and AI-assisted development guidelines across all Scorpicor applications.

**Status:** v0.1.0 foundation; not yet a stable release. SDS-001–014 retain the identifiers and brand palette first established in Scorpicor Academy, adapted for independent applications. No application is automatically migrated.

## Start here

- [Design standard — SDS-001–014](docs/standard.md)
- [CSS architecture — SC-CSS-001](docs/css-architecture.md)
- [Workspace layout — SC-LAYOUT-001](docs/layout-standard.md)
- [Adoption and release policy](docs/adoption.md)
- [AI developer instructions](AGENTS.md)
- [Contributing and verification](CONTRIBUTING.md)

## Try the component gallery

No framework, build, account or API key required. From a local checkout:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/examples/ in your browser. The gallery is a synthetic reference, not a deployed service.

## Use the CSS

Copy the reviewed `styles/` directory from a specific Git commit into your application, preserving its file structure. Load `styles/index.css` once and opt in with `class="sds-root"` on the application root (usually `html`). Use `data-sds-theme="inverse"` for navy navigation or terminal surfaces. The package exports describe bundler integration for later use; the package is intentionally not published to a registry yet.

```html
<link rel="stylesheet" href="styles/index.css">
<div class="sds-root">
<main class="sds-main">
  <button type="button" data-variant="primary">Continue</button>
</main>
</div>
```

Use native semantics or your framework's accessible equivalents. The styles provide presentation, not application behaviour, identity or permissions. See the gallery for explicit busy, error and modal behaviour.

## Verification

Run `npm test` (Node 20+, no npm dependencies). Browser validation instructions are in [CONTRIBUTING.md](CONTRIBUTING.md). The target is WCAG 2.2 AA; automated tests are not certification.

## Licence

[MIT](LICENSE). The licence covers repository code and documentation, not permission to represent an application as an official Scorpicor product.
