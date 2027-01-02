# Delivery checklist

- Before each component change, check scope and complete the [mandatory Ndeko UI MCP review](../../AGENTS.md). Record the registry items reviewed and any approved deviations. Prefer native semantics and explicit TypeScript props. Keep stable values separate from translated labels.
- Use a flat `src/<kebab-case-name>/` directory with `ComponentName.tsx`, `types.ts` and one centered `ComponentName.stories.tsx`. Export implemented components by name from `src/index.ts`. Put tests outside component folders.
- Use statically detectable Tailwind utilities. Exercise Storybook controls in Persian RTL and English LTR. Preserve input and focus across language changes. Test narrow widths, mixed scripts, both themes, forced colors, keyboard access and accessible names.
- Preserve focus during state changes and restore it after closing overlays. Respect both system and application reduced motion. Check interruptions and resizing.
- Run formatting and checks, inspect the archive and test the packed package in the extension before owner review.
