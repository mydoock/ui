import type { HTMLAttributes } from 'svelte/elements'

import type { IconProps } from '../icon/types.js'

export type SegmentedControlSize = 'small' | 'medium' | 'large'

export interface SegmentedControlOption {
  value: string
  label: string
  icon?: IconProps['glyph']
  disabled?: boolean
}

export type SegmentedControlProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'role' | 'aria-label' | 'aria-labelledby'
> & {
  label: string
  options: readonly SegmentedControlOption[]
  size?: SegmentedControlSize
  name?: string
  value?: string
  disabled?: boolean
  required?: boolean
  ref?: HTMLDivElement | null
  onValueChange?: (value: string) => void
}
