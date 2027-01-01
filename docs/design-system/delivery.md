# Implementation and agent checklist

[System](README.md) · [Repository rules](../../AGENTS.md) · [Package manifest](../../package.json)

## Decide before coding

For each change record the primary task and its keyboard and touch paths, the object that persists between states, and the smallest layout that fits both translations. Use the [ranked decision rules](README.md) to choose between alternatives. Measure actual start and end bounds before adding animation code. If there is no shared object, identify the simpler state cue. Use existing utilities and the smallest behavior primitive that meets these requirements.

## Build from the existing library

1. Inspect [exports](../../src/index.ts), the closest component, its types, its single story and [verification](../../verify.mjs). If composition solves the task, reuse it. For example, combine Field and Input before creating a new text control. Check installed Bits UI exports and documentation before implementation as required by AGENTS. Wrap a matching primitive while preserving behavior. Native radio inputs and anchors already have specific contracts here.
2. Use Svelte 5 and the package's TypeScript style. Create a flat `src/<kebab-case-name>/` with `ComponentName.svelte`, `ComponentName.stories.ts` and `types.ts` only. Use type-only exports there. Put tests outside component folders. Use explicit public types, descriptive names, braced control flow, block arrows and blank lines between independent operations. Follow pinned formatting and lint presets.
3. Use typed `$props()`, `$bindable` for supported values or refs and `$props.id()` for local relationships. Forward relevant attributes and class without allowing a caller to break required roles. Keep stable values separate from localized labels. Use module-level static class maps like [Button](../../src/button/Button.svelte). **Proposed test** — one user edit produces one callback, external state updates never echo an edit.
4. Import the preset once. Register each component file via `@source` in [preset.css](../../src/styles/preset.css). Keep complete utility strings in source. Expose implemented runtime components and public types by name in the index. Do not export examples.

```css
@import 'tailwindcss';
@import '@mydook/ui/preset.css';
```

| Prefer                                              | Avoid                                        | Reason                                                    |
| --------------------------------------------------- | -------------------------------------------- | --------------------------------------------------------- |
| `bg-surface-secondary text-foreground`              | `bg-gray-100 text-black`                     | Preset clears default colors and roles change with theme. |
| `invalid ? 'text-error' : 'text-foreground'`        | Building a class from `'text-' + role`       | Tailwind must detect the entire class.                    |
| `gap-controls p-card`                               | Local copies of 8 and 16 for those roles     | Preserve meaning when dimensions evolve.                  |
| `focus-visible:dook-focus`                          | Removing outlines and adding shadow          | Forced colors and keyboard geometry need an outline.      |
| `dook-motion:transition-colors` with gated duration | Ungated transitions or JS timeouts for state | Both motion preferences must work during interaction.     |

Use built-in variants first, then mapped roles. Use arbitrary values only for real scale gaps. Isolate custom CSS where utilities cannot express the behavior, such as the shared backdrop guard. Avoid runtime helpers, dependencies and observers until an implemented feature requires them. Clean up observers and animations on teardown. Keep translated content, validation, persistence and recovery in the host.

## Storybook contract

Use one primary named story with typed meta per component. Center horizontally and vertically via [preview](../../.storybook/preview.ts). Keep Controls local, rely on shared globals for language, theme and motion. The initial preview is English, dark and system motion. Background controls are disabled and accessibility tests are set to error. [Manager](../../.storybook/manager.ts) starts dark and listens to `globalsUpdated`. Change appearance once and verify both toolbar/sidebar and canvas. Keep manager-only colors and fonts outside the preset.

- Use inline radios for size, selects for variants and glyph mappings, booleans for state and editable text for translations, hints and failures. Follow [Field](../../src/field/Field.stories.ts) for preserving a live input through snippet updates. Use the same story for extremes and combined states.
- Keep shared foundation examples in [src/stories](../../src/stories/). [Story utilities](../../.storybook/utilities.css) explicitly scan examples. A successful preview alone cannot prove the package scan path works.
- [Package files](../../package.json) allow built CSS, JS, Svelte and declarations with exclusions. Inspect the packed file list and generated CSS. Reject stories, tests, example helpers, fonts, licenses from story fonts, brand images, manager configuration and tooling. Verify the package works with only the documented imports and host-supplied fonts.

## Known distinctions and drift

- The [Button example](../../src/button/stories/ButtonExample.svelte) uses a subfolder and helper types. This conflicts with the flat folder rule. Follow AGENTS for new work. Its constrained width belongs to the canvas.
- The package guide mentions Button source registration. The preset registers all fourteen component files. Continue registering every new implementation.
- The [Motion fixture](../../src/stories/Motion.svelte) uses pressed buttons and variable widths. The exported SegmentedControl uses radios and equal widths. Use the export for modes. Its medium weight and extra-small shadow are local styling, outside the two semantic weights and three elevation roles.
- Input uses its own edge focus and control type tiers. Switch has a longer morph. Button interpolates radius. Preserve these specific treatments and do not promote them to shared defaults.
- The [Materials fixture](../../src/stories/Materials.svelte) places an elevated sample over scrim. The [radius fixture](../../src/stories/RadiusElevation.svelte) explicitly labels the overlay/dialog pairing. Use the latter for proposed modal geometry. Neither fixture implements dialog behavior.
- [Verification](../../verify.mjs) includes some `motion:full` URLs. The preview exposes `system` and `reduce` and treats any non-reduce value as system. Use the declared globals for new checks.

## Before handoff

**Required sign-off in priority order.** Accessibility and functional correctness must pass first. A failed prerequisite blocks handoff regardless of visual quality.

1. [ ] **Apple-inspired interaction quality.** Verify primary action, hierarchy, alignment, typography, keyboard route, touch reach and a safe return in both languages and themes. Confirm depth still reads without glass.
2. [ ] **Morphing-first continuity.** Identify the shared element or explain why no spatial relationship exists. For a morph capture the resting, intermediate and expanded states and the reverse. Test interruption, lost trigger, live reduction, focus, unscaled text and frame cost. Confirm reduced mode reaches the identical functional result immediately.
3. [ ] **Compactness and information density.** Record measured face and hit dimensions, internal padding, gaps and narrowest usable layout. Compare with the [density examples](foundations.md). Explain any excess and confirm translations, focus and targets remain intact.

If priorities conflict, document which higher-ranked requirement determined the outcome and how the remaining requirements were preserved.

The following review sequence includes proposed manual checks beyond the automated suite.

- [ ] Identify the closest export and list intentional differences. Check the public types and preset source registration. Keep new proposals distinct from current behavior.
- [ ] Use the Node version in [.nvmrc](../../.nvmrc) and pinned pnpm. Run `pnpm storybook`. Inspect one centered component story and the related foundation story together. Check the control beside siblings and in a real field or action group.
- [ ] Capture English and Persian in both light and dark. Compare at the same viewport, zoom, font readiness and settled state. Test 320 px and wide layouts, 200% zoom, missing fonts, long translations and mixed-direction data. Review alignment, clipping, target boundaries, baseline, first-line marks, radius, depth and motion origin.
- [ ] Change language and theme without remounting. Verify drafts, selection, scroll, active item, focus and portaled geometry. Verify manager and preview theme synchronization.
- [ ] Test rest, hover, down, cancellation, keyboard focus, checked, mixed, invalid, read-only, disabled, busy and failure as applicable. Hit target edges, check adjacent actions do not fire and confirm names, descriptions, form values and announcements.
- [ ] Use keyboard alone, then forced colors, opaque fallback and each motion reduction source independently. Interrupt a transition. Confirm no stale animation, duplicated focus stop or repeat submission. Check actual contrast, including blended states.
- [ ] Before pushing follow `pnpm format` and `pnpm check`. Review the diff for unrelated edits. The check runs lint, formatting verification, type checks, tests, package and Storybook builds and Chromium verification. Inspect generated `review/` images against the prior accepted render. Screenshots alone are not pixel-diff approval.
- [ ] Inspect a local `pnpm pack` archive without publishing. Record commands, conditions, visual differences, unresolved failures and any proposed exception. Update the linked chapter when a contract changes.
