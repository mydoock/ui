# Dook UI

**Before creating or modifying any UI, read and follow the [Dook UI design specification](docs/design-system/README.md) and its linked chapters.** This includes components, tokens, styles and Storybook examples. Check the current component contract, distinguish proposed patterns from shipped APIs and complete the agent checklist before handoff.

**Mandatory UI priorities, in order**

1. Apple-inspired interaction quality and clarity, especially macOS and iOS.
2. Morphing-first continuity for related states and surfaces.
3. Compactness and information density.

Accessibility and functional correctness are prerequisites. Apply the [review checklist](docs/design-system/delivery.md) in this order and explain conflicts before handoff.

Always follow the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html). Use named exports when public runtime exports are introduced. Use descriptive names, explicit public types, braced control flow and block arrows. Separate top-level declarations and independent operations with a blank line. Use the pinned @mydook/ts-rules presets for formatting and linting.

The package provides semantic tokens and a Tailwind preset. Keep primitives in `primitives.css`, semantic theme roles in `semantics.css`, and Tailwind mappings in `preset.css`. Use semantic colors in product styles. Add component-specific helpers or runtime dependencies only when an implemented component needs them.

Before implementing a component, check the installed Bits UI exports and the Bits UI documentation. When Bits UI provides a matching component, always prefer wrapping or composing it over reimplementing its behavior from scratch. Customize its visual styling freely to match Dook’s design while preserving accessibility, keyboard interaction and state management.

Style components and their examples with Tailwind utilities. Map shared tokens in `preset.css` and register component sources there so installed packages generate the same utilities as Storybook. Keep utility names statically detectable. Prefer built-in variants and motion utilities. Reserve arbitrary values for gaps in the utility and token scales, and isolate custom CSS only when Tailwind cannot express the behavior.

Keep fonts, brand assets, stories and tooling outside the published package. Colocate exactly one centered Storybook story with each component. Expose meaningful configurations through Controls and use the shared theme and language globals. Run `pnpm format` and `pnpm check` before pushing. Use Conventional Commits with sentence-case subjects. Use `main` as the only long-lived branch. Releases use npm OIDC.

## Component folder structure

Always use a flat `src/<kebab-case-name>/` folder with these three files, as in `src/radio-group/`.

- `ComponentName.svelte` contains the component implementation.
- `ComponentName.stories.ts` contains the single story, example markup, controls and all story helpers.
- `types.ts` contains type-only exports. Packaging omits its empty JavaScript output.

Do not create component subfolders, separate example components or companion story files. Reserve the top-level `src/stories/` for shared foundation stories. Use `*.test.ts` or `*.spec.ts` for test entries outside component folders. Check the folder against this layout before handing off a component.

Expose implemented public components through named package exports alongside the Tailwind preset. Do not export unimplemented components.
