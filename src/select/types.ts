import type { Select } from 'bits-ui'

export type SelectSize = 'small' | 'medium' | 'large'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export type SelectProps = Omit<
  Select.TriggerProps,
  | 'disabled'
  | 'name'
  | 'child'
  | 'children'
  | 'type'
  | 'role'
  | 'value'
  | 'aria-expanded'
  | 'aria-controls'
  | 'aria-activedescendant'
  | 'aria-haspopup'
> & {
  options: readonly SelectOption[]
  placeholder: string
  size?: SelectSize
  value?: string
  name?: string
  disabled?: boolean
  required?: boolean
  onValueChange?: (value: string) => void
}
