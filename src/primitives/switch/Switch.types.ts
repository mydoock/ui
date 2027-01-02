import type { Switch as SwitchPrimitive } from '@base-ui/react/switch'

export type SwitchProps = Omit<SwitchPrimitive.Root.Props, 'className'> & {
  className?: string
}
