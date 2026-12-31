# Dook UI

Bilingual Svelte 5 components and CSS tokens for Persian and English.

## Development

Use Node from .nvmrc and pnpm 10.32.1. Run `pnpm install --frozen-lockfile`,
`pnpm exec playwright install chromium`, then `pnpm check`. The checks run
Oxlint, Oxfmt, Svelte diagnostics, release tests, packaging, a Storybook build
and Chromium accessibility and interaction checks. Screenshots go in review/.

Run `pnpm storybook`. Choose language and theme in the toolbar. Use Controls
to adjust Button, Dialog and Switch. Select a color tile to copy its CSS
variable name. Storybook uses Google Fonts for Nunito Sans and Vazirmatn.
The package includes no font files or font requests.

## Consumption

Import the components from `@mydook/ui`, icons from `@mydook/ui/icons` and
the compiled stylesheet from `@mydook/ui/styles.css`. For tokens alone use
`@mydook/ui/tokens.css`. Consumers own font loading and can override
`--dook-type-family-latin` and `--dook-type-family-persian`.

Set lang, dir, data-theme and data-motion on the document root. Pass localized
labels to Dialog and Switch. Button defaults to type button and accepts primary
or quiet tones. Compile additional Tailwind utilities passed through class in
the consuming application. Preserve the Lucide notice when redistributing icons.

Use `pnpm pack` to test a local archive.

## Releases

Use Conventional Commits with sentence-case subjects. Husky checks staged files
and commit messages. Pushes to main run the same checks as pull requests.
A successful verified release deploys the Storybook artifact from that run to
[GitHub Pages](https://mydoock.github.io/ui/). Configure Pages to use GitHub Actions.

Before enabling releases, obtain owner approval for the initial npm package
setup. [Staging a new name](https://docs.npmjs.com/staged-publishing/) creates
a public placeholder. If the package has no settings yet, an authorized
maintainer must bootstrap it on npm first. Configure an npm trusted publisher
for `mydoock/ui`, workflow `release.yml`, with **stage publish only**.
Set the GitHub Actions repository variable `NPM_STAGING_ENABLED` to `true`
only after setup. No npm token is needed in GitHub.

A qualifying main push stages the versioned archive with OIDC and provenance.
Review it on npm and approve with 2FA. The job waits up to 15 minutes, checks
the public archive's SHA-512 integrity, then creates the Git tag and GitHub
Release. A separate job verifies signatures and provenance. After a timeout,
approve the original candidate and rerun its job. A manual main dispatch can
finalize an already approved matching archive without submitting another one.
Keep main stable while approval is pending.
