# Dook UI

Svelte 5 components and a Tailwind CSS v4 preset for Persian and English.
Explore the [component stories and palette](https://mydoock.github.io/ui/).

## Use

Install @mydook/ui alongside Svelte 5 and Tailwind CSS 4. Import the preset
after Tailwind in your application stylesheet.

```css
@import 'tailwindcss';
@import '@mydook/ui/preset.css';
```

```svelte
<script lang="ts">
  import { Button } from '@mydook/ui'
</script>

<Button tone="primary">Continue</Button>
```

Button, Dialog and Switch are the only component exports. Supply localized
labels and snippets. Dialog accepts an optional closeIcon snippet. Consumers
own icons and fonts. Set lang, dir, data-theme and data-motion on the document
root. Light and dark themes override the system default.

## Architecture

Each src/components directory contains a Svelte implementation, a named
export, and one colocated story with Controls. Bits UI supplies keyboard and
focus behavior. Use Svelte snippets for composition and bindable state for
controlled interactions. Keep short Tailwind Variants definitions with the
component. Extract larger definitions to a sibling variants module.

The [two-tier token model](https://martinfowler.com/articles/design-token-based-ui-architecture.html)
keeps raw palette values in primitives.css. The semantic roles in semantics.css
map those values to themes. theme.css composes both layers. base.css defines
shared control styles. The preset registers semantic utilities such as
bg-surface-page and text-accent-strong. Components consume semantic roles only.

## Development

Use Node from .nvmrc and pnpm 10.32.1. Run `pnpm install --frozen-lockfile`,
`pnpm exec playwright install chromium`, then `pnpm check`. Screenshots go in
review/. Run `pnpm storybook` to try the language and theme toolbar controls.
The palette supports tier selection, search and copying CSS variable names.
Only stories use Lucide and Google Fonts.

## Releases

Develop on main, the only long-lived branch. Husky checks staged files and
Conventional Commits. Every main push runs CI and semantic-release. Features,
fixes and breaking changes determine versions. A release uses GitHub Actions
OIDC for direct npm trusted publishing with provenance. The workflow verifies
the published version and deploys Storybook to GitHub Pages. Configure npm
for mydoock/ui and release.yml with publish permission. No npm token is stored.
