# Adoption and release policy

This public repository is intended to be the single authoritative SDS source once the initial PR is accepted. Stable rule IDs are independent of package versions. New adopters should pin a reviewed commit; do not fetch floating main in production.

1. Compare your existing palette, spacing and interaction rules with SDS. Record differences rather than silently replacing application styles.
2. Vendor the reviewed CSS or integrate the package from a reviewed checkout. Opt in with .sds-root. Keep application-specific layouts, permissions, persistence and business state in your own application.
3. Use native components or accessible framework wrappers; adopt incrementally. Do not break existing user workflows or auth boundaries.
4. Run the consuming application's own regression, browser and accessibility checks. Test at 320–375px and 1280px, keyboard and touch, and reduced motion.
5. Record the pinned version or commit and any temporary deviation.

Compatibility: token names and semantic variants are a public contract. During v0.x they may change with a documented migration. Use semantic versioning for future releases, changelog entries for every user-facing change, and review breaking changes explicitly. No registry publication, release tag, deployment or automatic downstream update is part of initialisation.

CSS is universal; React, Vue or other adapters may be introduced in separate packages only after their requirements are reviewed. Brand logos and separately licensed assets are not part of this foundation.
