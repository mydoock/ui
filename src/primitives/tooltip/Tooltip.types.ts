import type { Tooltip } from '@base-ui/react/tooltip'

export type TooltipProviderProps = Tooltip.Provider.Props

export type TooltipRootProps<Payload = unknown> = Tooltip.Root.Props<Payload>

export type TooltipTriggerProps<Payload = unknown> =
  Tooltip.Trigger.Props<Payload>

export type TooltipHandle<Payload> = Tooltip.Handle<Payload>

export type TooltipContentProps = Omit<Tooltip.Popup.Props, 'className'> &
  Pick<Tooltip.Positioner.Props, 'side' | 'sideOffset' | 'align'> & {
    className?: string
    glide?: boolean
  }
