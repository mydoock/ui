import type { Checkbox as CheckboxPrimitive } from '@base-ui/react/checkbox'

export type CheckboxRootProps = Omit<
  CheckboxPrimitive.Root.Props,
  'className'
> & {
  className?: string
}

export type CheckboxIndicatorProps = Omit<
  CheckboxPrimitive.Indicator.Props,
  'className'
> & {
  className?: string
}
