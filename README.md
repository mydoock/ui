# @mydook/ui

React 19 library foundation for Dook. The package has no public components, palette or custom Tailwind theme. Future components will use [Ndeko UI](https://ui.ndekocode.dev/). See the [implementation guide](docs/design-system/README.md).

Use Node 26.13.1 and pnpm 10.32.1. Run `pnpm install --frozen-lockfile`, `pnpm storybook` for development and `pnpm check` before release. Vite builds the ES module and TypeScript emits declarations. React and React DOM are peers. Storybook uses React, Vite, Tailwind v4 and the accessibility addon. Its language, theme and motion controls apply to the preview document.

Consumers with Tailwind v4 can register the built library for utility scanning in their CSS.

```css
@import 'tailwindcss';
@import '@mydook/ui/styles.css';
```

The stylesheet only registers the package source. Host apps own fonts and application styles. Run `pnpm pack --out ../dook-web/vendor/mydook-ui-react.tgz` to refresh the local integration, then update the file dependency and lockfile in dook-web. No publication is needed.
