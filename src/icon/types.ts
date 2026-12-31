import type { LucideIcon } from '@lucide/svelte'

export type IconSize = 16 | 18 | 20 | 24

export interface IconProps {
  glyph: LucideIcon
  size?: IconSize
  /** Enable only for logical directions such as next and previous. */
  mirrorInRtl?: boolean
}
