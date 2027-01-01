# Dook UI

**Before creating or modifying any UI, read and follow the [Dook UI design specification](docs/design-system/README.md) and its linked chapters.** This includes components, tokens, styles and Storybook examples. Check the current component contract, distinguish proposed patterns from shipped APIs and complete the agent checklist before handoff.

**Mandatory UI priorities, in order**

1. Apple-inspired interaction quality and clarity, especially macOS and iOS.
2. Morphing-first continuity for related states and surfaces.
3. Compactness and information density.

Accessibility and functional correctness are prerequisites. Apply the [review checklist](docs/design-system/delivery.md) in this order and explain conflicts before handoff.

Always follow the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html). Use named exports when public runtime exports are introduced. Use descriptive names, explicit public types, braced control flow and block arrows. Separate top-level declarations and independent operations with a blank line. Use the pinned @mydook/ts-rules presets for formatting and linting.

Use React with TypeScript and Tailwind CSS v4. Review Ndeko UI before implementing approved components. Keep public exports named and exclude stories, brand assets, fonts and tooling from distribution. Follow the [delivery checklist](docs/design-system/delivery.md). Run `pnpm format` and `pnpm check` before pushing. Use Conventional Commits with sentence-case subjects, main and npm OIDC.
