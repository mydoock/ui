import type { Switch as SwitchPrimitive } from '@base-ui/react/switch'

export type SwitchRootProps = Omit<SwitchPrimitive.Root.Props, 'className'> & {
  className?: string
}

export type SwitchThumbProps = Omit<
  SwitchPrimitive.Thumb.Props,
  'className'
> & {
  className?: string
}
