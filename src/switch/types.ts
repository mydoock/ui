import type { Switch } from 'bits-ui'

export type SwitchSize = 'small' | 'medium' | 'large'

export type SwitchProps = Omit<
  Switch.RootProps,
  'child' | 'children' | 'type' | 'role' | 'aria-checked' | 'value'
> & {
  label: string
  description?: string
  size?: SwitchSize
  value?: string
}
