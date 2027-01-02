---
name: build-ndeko-primitive
description: Implement or revise a named primitive component in Dook UI using current NdekoUI MCP registry references, theme tokens, and examples.
---

# Build an NdekoUI Primitive

Use this skill when the user gives a primitive name, for example `/build-ndeko-primitive button`. Work in the `dook-ui` package. Follow its `AGENTS.md`, `docs/design-system/README.md`, and linked component and delivery guidance first; those instructions define current conventions and take precedence over this workflow.

## Consult NdekoUI first

Before changing the requested component, use the NdekoUI MCP server for fresh guidance:

1. Call `get_design_guidelines`.
2. Call `get_theme` before writing or changing styles.
3. Call `search_items` with the user's primitive name and `kind: 'primitive'`.
4. Call `get_item` for the relevant primitive. Inspect relevant examples returned by search when they clarify supported states, variants, sizes, or interactions.
5. Open the primitive's `previewUrl` or `fullPageUrl` from `get_item` and inspect the live preview before implementation. Check the actual dimensions, spacing, typography, marks/icons, and every demonstrated state. The source establishes behavior and styling details; the preview establishes how those details compose and which states the example presents. Do not infer the visual contract from source alone.

Treat the registry implementation and current guidelines as the component contract. Use Ndeko defaults and make only Dook-specific adaptations already approved in the repository. Do not invent variants or copy styling decisions from other Dook screens as authority. If the MCP server is unavailable, stop before UI edits and report the blocker. If no suitable registry match exists, compose from the closest Ndeko primitives and explain the choice; do not guess at missing registry behavior.
If the live preview URL cannot be opened, use the registry's preview/example data when available and record that limitation. Do not silently substitute an approximation for an icon, mark, state, or layout shown by the registry. Follow registry dependencies such as shared icon modules; inspect those registry items and use their semantic exports instead of drawing substitutes or importing a different icon set.

## Implement the primitive

- Name the component from the requested registry item and use a kebab-case folder under `src/primitives/`, for example `src/primitives/button/`.
- Follow the component file contract in the Dook delivery docs: component implementation, explicit prop types, and one centered Storybook story in the component folder.
- Use React, TypeScript, Tailwind CSS v4, named runtime exports, and the project's pinned formatting and lint rules.
- Preserve the semantics, keyboard behavior, accessible naming, focus visibility, disabled behavior, and states specified by the Ndeko component contract. Follow Dook delivery requirements for target size, RTL, reduced motion, and state changes while preserving Ndeko visual defaults.
- Use semantic theme utilities from the preset. Do not introduce raw palette classes, component-local color values, or a duplicate palette. Keep utility class names statically detectable.
- Keep app workflows, persistence, translations, and browser behavior in consumers. Component behavior should be controlled through documented props and callbacks.
- Keep component modules free of top-level side effects. Do not import the preset stylesheet from a component.
- Add one centered Storybook entry under `Primitives/<ComponentName>` using the metadata pattern in `docs/design-system/delivery.md`. Demonstrate the states and controls relevant to the Ndeko contract; use the existing global theme, palette, neutral family, radius, language, and motion controls.
- Match the live preview's demonstrated composition and states in Storybook. If it shows several labeled controls or disabled examples, include those examples using the implemented Dook primitives where available. Keep additional Storybook args limited to real component props.
- Export the component by name from `src/primitives/index.ts` with a static re-export. Preserve the package API `@mydook/ui/primitives`; do not add a per-component subpath unless requested.

### Compound component exports

Before choosing exports, inspect [Segments](../../../src/primitives/segments/Segments.tsx) and [the primitives entry point](../../../src/primitives/index.ts). When a primitive has a root and separately rendered parts, follow Dook's compound API even when Ndeko exports those parts individually.

- Keep each part a module-local named function. Export one plain `as const` object with `Root` and the actual public parts. Use this pattern for Toggle Group:

  ```tsx
  export const ToggleGroup = {
    Root: ToggleGroupRoot,
    Item: ToggleGroupItem,
  } as const
  ```

- Statically re-export only that object at runtime. Do not export standalone parts, make the object callable, or use `Object.assign`. Keep internal elements such as Toggle Group's travelling indicator private.
- Define the root props directly as `<ComponentName>RootProps` in the types file. Name other public props after their parts, such as `ToggleGroupItemProps`. Use these types throughout and re-export them with `export type`. Do not introduce a generic `<ComponentName>Props` alias for the root.
- Use the compound API in the story, such as `<Group.Root>` and `<Group.Item>` when importing `ToggleGroup as Group`. Check existing callers before changing a shipped API and migrate affected examples.

## Verify and hand off

Format changed files, then run `pnpm typecheck` and `pnpm build`. Follow any stricter repository instruction that applies to the requested handoff. Do not add or run tests unless the user asks for testing or verification.

For compound primitives, inspect `dist/primitives/index.d.ts` and the component's generated declarations after building. Confirm that the only runtime export for the primitive is the object with readonly part keys, and that the public types use the part names. Local function declarations referenced by the object are expected.

Before handoff, compare the implementation and Storybook preview against the Ndeko live preview. Confirm that the visible sizes, spacing, icons/marks, and shown states match, and that registry dependencies were honored. A successful typecheck or build does not verify visual fidelity.

In the handoff, name the Ndeko registry items reviewed, summarize the shipped props and states, list files changed, and report checks run. Identify any Dook deviation and its existing approval or measured accessibility reason. Call out any preview access limitation. Do not claim a behavior was verified if only the build was run.
