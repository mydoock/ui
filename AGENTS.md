# Dook UI

Always follow the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html). Use named exports when public runtime exports are introduced. Use descriptive names, explicit public types, braced control flow and block arrows. Separate top-level declarations and independent operations with a blank line. Use the pinned @mydook/ts-rules presets for formatting and linting.

The package provides semantic tokens and a Tailwind preset. Keep primitives in `primitives.css`, semantic theme roles in `semantics.css`, and Tailwind mappings in `preset.css`. Use semantic colors in product styles. Add component-specific helpers or runtime dependencies only when an implemented component needs them.

Style components and their examples with Tailwind utilities. Map shared tokens in `preset.css` and register component sources there so installed packages generate the same utilities as Storybook. Keep utility names statically detectable. Prefer built-in variants and motion utilities. Reserve arbitrary values for gaps in the utility and token scales, and isolate custom CSS only when Tailwind cannot express the behavior.

Keep fonts, brand assets, stories and tooling outside the published package. Colocate exactly one centered Storybook story with each component. Expose meaningful configurations through Controls and use the shared theme and language globals. Run `pnpm format` and `pnpm check` before pushing. Use Conventional Commits with sentence-case subjects. Use `main` as the only long-lived branch. Releases use npm OIDC.

Reserve `types.ts` for type-only exports. Packaging omits its empty JavaScript output. Keep Storybook helpers in the story file or a `stories/` directory and use `*.stories.ts`, `*.test.ts` or `*.spec.ts` for development entries.

Expose implemented public components through named package exports alongside the Tailwind preset. Do not export unimplemented components.
