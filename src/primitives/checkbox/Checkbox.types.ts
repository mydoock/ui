import type { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'

export type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, 'className'> & {
  className?: string
}
