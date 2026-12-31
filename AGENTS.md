# Dook UI

Always follow the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html).
Use named exports except when a framework contract requires a default export.
Use descriptive names, explicit public types, braced control flow and block arrows.
Separate top-level declarations and independent operations with a blank line.
Use the pinned @mydook/ts-rules presets for formatting and linting. Check Svelte
scripts and import groups manually. Keep shared rules in ts-rules.

Keep fonts, brand assets, stories and tooling outside the package. Use one
centered story per component with Controls and shared theme and language globals.
Run pnpm format and pnpm check before pushing. Use Conventional Commits with
sentence-case subjects. Use main as the only long-lived branch. Release automatically with npm OIDC.

Use semantic colors only in components. Separate adjacent CSS rules with one blank line. Keep package exports limited to components and the Tailwind preset.
