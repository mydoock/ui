# Delivery checklist

- [ ] Before each component change, check scope and complete the [mandatory Ndeko UI MCP review](../../AGENTS.md). Record the registry items reviewed and any approved deviations. Prefer native semantics and explicit TypeScript props. Keep stable values separate from translated labels.
- [ ] Use a flat folder under the package entry point, such as `src/primitives/<kebab-case-name>/` or `src/blocks/<kebab-case-name>/`. Include `<ComponentName>.tsx`, `<ComponentName>.types.ts`, and one centered `<ComponentName>.stories.tsx`. Add `<ComponentName>.variants.ts` when the component has a class variant recipe. Put tests outside component folders.
- [ ] Implement components as named function exports. Export public components and prop types from `src/primitives/index.ts` or `src/blocks/index.ts`; keep recipe helpers such as `buttonVariants` out of those package entry points unless a consumer-facing helper is requested.
- [ ] For simple Tailwind class recipes, use `class-variance-authority`, matching the Ndeko primitive registry. Keep base and variant classes as arrays; CVA accepts them directly, so do not join them into strings.
- [ ] For a primitive Storybook entry, use `title: 'Primitives'` and name the story export after the component. This produces one sidebar entry such as `Primitives/Button` without a nested `Playground` story. Keep the preview centered and use the existing global theme, palette, neutral family, radius, language, and motion controls.
- [ ] Represent only real component props as Storybook args. Give every arg a default in the meta or story `args` object. Document each controlled arg with a description, control, finite `options` where relevant, and `table.type` plus `table.defaultValue`.
- [ ] Keep presentation-only dependencies in `devDependencies` and import them only from stories. Check that they do not appear in `dist` or the packed package.
- [ ] Use statically detectable Tailwind utilities. Exercise Storybook controls in Persian RTL and English LTR. Preserve input and focus across language changes. Test narrow widths, mixed scripts, both themes, forced colors, keyboard access, and accessible names.
- [ ] Preserve focus during state changes and restore it after closing overlays. Respect both system and application reduced motion. Check interruptions and resizing.
- [ ] Run formatting and checks, inspect the archive, and test the packed package in the extension before owner review.
- [ ] After implementation and checks, include a suggested Conventional Commit message with a sentence-case subject in the handoff.
