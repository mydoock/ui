import type { Snippet } from 'svelte'
import type { HTMLAttributes } from 'svelte/elements'

export type SurfaceMaterial =
  | 'solid'
  | 'subtle'
  | 'elevated'
  | 'glass'
  | 'glass-elevated'

export type SurfaceRadius = 'control' | 'card' | 'dialog' | 'pill'

export type SurfaceProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  'material'?: SurfaceMaterial
  'radius'?: SurfaceRadius
  'data-backdrop'?: 'controlled'
  'ref'?: HTMLDivElement | null
  'children': Snippet
}
