import type { HTMLAttributes } from 'svelte/elements'

export type RadioGroupSize = 'small' | 'medium' | 'large'

export interface RadioGroupOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

export type RadioGroupProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'role' | 'aria-label' | 'aria-labelledby'
> & {
  label: string
  options: readonly RadioGroupOption[]
  size?: RadioGroupSize
  name?: string
  value?: string
  disabled?: boolean
  required?: boolean
  ref?: HTMLDivElement | null
  onValueChange?: (value: string) => void
}
