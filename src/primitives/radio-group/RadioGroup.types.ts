import type { Radio } from '@base-ui/react/radio'
import type { RadioGroup } from '@base-ui/react/radio-group'

export type RadioGroupRootProps<Value = string> = Omit<
  RadioGroup.Props<Value>,
  'className'
> & {
  className?: string
}

export type RadioGroupItemProps = Omit<Radio.Root.Props, 'className'> & {
  className?: string
}

export type RadioGroupIndicatorProps = Omit<
  Radio.Indicator.Props,
  'className'
> & {
  className?: string
}
