import type { Input as InputPrimitive } from '@base-ui/react/input'

export type InputProps = Omit<InputPrimitive.Props, 'className' | 'size'> & {
  className?: string
  size?: 'sm' | 'default' | 'lg'
}
