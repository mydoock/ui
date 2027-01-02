import type { Toggle } from '@base-ui/react/toggle'
import type { ToggleGroup } from '@base-ui/react/toggle-group'
import type { VariantProps } from 'class-variance-authority'

import type { toggleGroupItemVariants } from './ToggleGroup.variants'

type ToggleStyle = VariantProps<typeof toggleGroupItemVariants> & {
  className?: string
}

export type ToggleGroupRootProps<Value extends string = string> = Omit<
  ToggleGroup.Props<Value>,
  'className'
> &
  ToggleStyle & {
    /** Move one indicator between pressed items in single-select groups. */
    travel?: boolean
    indicatorClassName?: string
  }

export type ToggleGroupItemProps<Value extends string = string> = Omit<
  Toggle.Props<Value>,
  'className'
> &
  ToggleStyle
