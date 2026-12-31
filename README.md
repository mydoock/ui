# Dook UI

`@mydook/ui` ships Dook color tokens and a Tailwind CSS v4 preset. Its monochromatic accent is pure black in light appearance and pure white in dark appearance. Independent neutral ramps shape each appearance, with semantic hues reserved for status roles.

## Use

Install `@mydook/ui` alongside Tailwind CSS 4. Import the preset after Tailwind:

```css
@import 'tailwindcss';
@import '@mydook/ui/preset.css';
```

Set `data-theme="light"` or `data-theme="dark"` on the document root for an explicit appearance. Without an explicit value, the preset follows `prefers-color-scheme`.

The preset exposes semantic utilities such as `bg-surface-canvas`, `bg-surface-glass`, `text-foreground`, `text-link`, `border-border-default`, `bg-primary`, and `bg-success-background`. Import `preset.css` as the single entry point so its token layers stay together.

## Token structure

- `src/styles/primitives.css` contains neutral and status color ramps. The accent uses neutral endpoints rather than a separate brand hue.
- `src/styles/semantics.css` maps purpose-based roles for surfaces, materials, text, borders, focus, accent, interaction states, and status messages in both themes.
- `src/styles/theme.css` loads the primitive and semantic layers.
- `src/styles/preset.css` registers semantic colors with Tailwind and contains no component styling helpers.

Do not use primitive palette values in product components. Use semantic roles so themes and future platform-specific presentations can evolve without changing component intent. The primary accent is `#000000` in light appearance and `#ffffff` in dark appearance; hover and pressed states move through theme-specific neutral steps. Glass surface tokens are translucent materials; keep text on their paired semantic foreground roles and preserve the documented opacity levels over variable backgrounds.

The design rationale, token roles, and contrast results are documented in [docs/design/token-review.md](../docs/design/token-review.md). Storybook's palette shows the primitive ramps and semantic roles in Persian and English, in light and dark appearances.

Storybook loads Estedad and Nunito Sans from `.storybook/fonts` for its palette and bilingual interface previews. Their assets and OFL notices are outside the package file allowlist; they are not referenced by package styles, dependencies, or public exports.

## Development

Use Node from `.nvmrc` and pnpm 10.32.1. Run `pnpm install --frozen-lockfile`, then `pnpm check`. Run `pnpm storybook` to inspect the palette and language/theme toolbar controls. The theme toolbar also updates Storybook's manager UI using its native theming API.

## Releases

Develop on `main`, the only long-lived branch. Husky checks staged files and Conventional Commits. Every main push runs CI and semantic-release. The release workflow publishes with npm OIDC and provenance, then deploys Storybook to GitHub Pages.
