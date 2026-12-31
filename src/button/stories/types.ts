import type { ButtonProps } from '../types.js'

export type ButtonArgs = Pick<
  ButtonProps,
  'variant' | 'size' | 'loading' | 'disabled' | 'fullWidth'
> & {
  label?: string
  icon?: 'none' | 'leading' | 'trailing' | 'both' | 'only'
}
