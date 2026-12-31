# Dook UI design specification

Read this section before designing or changing a component, its tokens or its examples. Only this package establishes shipped behavior. The unit of review is a working control in a group, in both languages and both appearances.

## Mandatory design priorities

**Accessibility and functional correctness are prerequisites.** Reject any design that loses data, obscures focus, breaks keyboard or touch access, ignores reduced motion or fails in either language. Among viable designs apply these pillars in rank order. Every UI review must address all three.

1. **Apple-inspired design and interaction quality.** Apply [macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos/) precision across window sizes and input methods and [iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios/) emphasis on the primary task, reachability and adaptation. Make the intended action, current state and route back apparent before adding effects.
2. **Morphing-first motion.** When the same object changes state, size or context, preserve its identity through the transition. A trigger expanding into a panel and returning to its origin is a defining Dook UI interaction. Apply the [continuity rules](interaction.md) before choosing an entrance effect.
3. **Compactness and information density.** Fit the most useful information into the smallest readable arrangement. Start with the [measured control sizes](components.md) and [spacing rules](foundations.md). Retain full hit targets even when the visible face is smaller.

### Resolve conflicts in order

| Conflict                                                    | Decision                                                                                                                                                     |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A morph delays typing, obscures focus or makes text stretch | Commit the active state immediately. Animate only the decorative shell. If readability still suffers, snap to the destination and preserve the common label. |
| A compact launcher cannot hold the expanded content         | Keep the launcher compact. Measure the larger destination independently and morph between them. Never preallocate an empty expanded panel.                   |
| Reducing a gap would merge separate targets or clip Persian | Keep target clearance and line height. Wrap, stack or move secondary actions behind a named control.                                                         |
| Glass, shadows or movement compete with the main task       | Restore a solid layer and clear hierarchy. Retain the origin cue through position and shared content.                                                        |
| Reduced motion is active                                    | Present the final state immediately with the same identity, focus path and accessible value.                                                                 |

## Reading path

1. [Foundations](foundations.md) — color, geometry, surfaces, depth and compact layout.
2. [Typography and bilingual layout](language.md) — reading order, long values, data and live changes.
3. [Interaction and accessibility](interaction.md) — state, focus, motion, morphs and interruption.
4. [Component specifications](components.md) — all current exports, sizes and exceptions.
5. [Proposed patterns](patterns.md) — unimplemented families and composition decisions.
6. [Implementation and agent checklist](delivery.md) — source structure, Storybook, regression testing and package boundaries.

## Authority

**Current** describes the checked-in library. [Public exports](../../src/index.ts) and colocated types determine what callers can use. [Styles](../../src/styles/) determine literal values. The [package guide](../../README.md), [agent instructions](../../AGENTS.md) and [verification code](../../verify.mjs) establish behavior. This specification interprets those sources for design decisions. Examples demonstrate composition. A story-only helper or a local exception never creates a new API.

**Proposed** labels recommendations beyond that evidence, including exact timings and dimensions for unimplemented patterns. The three priorities are mandatory even where the implementation recipe is proposed. Review these against the nearest existing component before adoption. Keep a proposal out of exports and tokens until implemented. When code and intent diverge, describe both, reproduce in Storybook and resolve in a scoped change. Never silently change the palette or infer a new standard from a single outlier.

## Design direction

The family is recognizable at small scale. The primary action forms one monochrome silhouette. An underline identifies navigation. A quiet filled well accepts text. A thin circle, traveling dot or moving thumb makes choice legible. Captions support the label without competing with it. Rounded floating surfaces carry depth while controls inside remain mostly flat.

**Platform principles in practice.** Review the following details at rest, during interaction and after completion.

- **macOS precision.** Can a person compare adjacent values and operate every item from the keyboard? Align labels and first lines, keep repeated controls medium or small, avoid adding a header and card around each field.
- **iOS directness.** Can a person touch the entire visible row and see the result without delay? Keep 44 px acquisition areas stable while the mark moves inside them.
- **visionOS depth.** Is the relationship between launcher and surface clear even with blur disabled? Make foreground tasks distinct by surface, position and focus. Reserve glass for controlled backgrounds.
- **Dook identity.** Retain bilingual metrics, monochrome emphasis, Lucide stroke and the existing depth roles. Avoid imitating platform chrome, importing a platform palette or using translucency as a default finish.

**Composition test.** Assemble a Field with hint and error, a Switch with description and a pair of Buttons. Read only the dark or light primary silhouettes. One action should dominate the decision, the setting must remain recognizable by thumb position, and the error must be identifiable without hue. If everything competes, remove fills and wrappers before adding more contrast.
