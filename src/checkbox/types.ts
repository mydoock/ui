import type { Checkbox } from 'bits-ui'

export type CheckboxSize = 'small' | 'medium' | 'large'

export type CheckboxProps = Omit<
  Checkbox.RootProps,
  'child' | 'children' | 'name' | 'type' | 'role' | 'aria-checked'
> & {
  name?: string
  size?: CheckboxSize
  description?: string
} & (
    | { label: string }
    | { 'label'?: never; 'aria-label': string }
    | { 'label'?: never; 'aria-labelledby': string }
  )
