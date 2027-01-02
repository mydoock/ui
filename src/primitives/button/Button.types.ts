import type { Button as ButtonPrimitive } from '@base-ui/react/button'

export type ButtonVariant =
  | 'default'
  | 'destructive'
  | 'outline'
  | 'secondary'
  | 'ghost'
  | 'link'

export type ButtonSize =
  | 'sm'
  | 'default'
  | 'lg'
  | 'icon-sm'
  | 'icon'
  | 'icon-lg'

export type ButtonProps = Omit<ButtonPrimitive.Props, 'className'> & {
  className?: string
  size?: ButtonSize
  variant?: ButtonVariant
}
