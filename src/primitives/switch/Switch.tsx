import type { ReactElement } from 'react'

import { Switch as SwitchPrimitive } from '@base-ui/react/switch'

import { cn } from '../../utils/cn'
import type { SwitchRootProps, SwitchThumbProps } from './Switch.types'

const THUMB = cn(
  'pointer-events-none block size-4 rounded-full bg-primary-foreground shadow-[0_1px_2px_rgb(0_0_0/0.2),0_0_0_var(--hairline)_rgb(0_0_0/0.04)]',
  'transition-[translate,width] duration-200 ease-(--ease-out-strong) motion-reduce:transition-none in-data-[motion=reduce]:transition-none',
  'group-active/switch:w-5 data-checked:translate-x-3 group-active/switch:data-checked:translate-x-2',
  'rtl:data-checked:-translate-x-3 rtl:group-active/switch:data-checked:-translate-x-2',
  'forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none',
)

export function SwitchRoot({
  className,
  ...props
}: SwitchRootProps): ReactElement {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'group/switch peer bg-foreground/15 inline-flex h-5 w-8 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 outline-none',
        'focus-visible:ring-ring/25 data-checked:bg-primary dark:bg-foreground/20 dark:data-checked:bg-primary focus-visible:ring-[3px] data-disabled:cursor-not-allowed data-disabled:opacity-50',
        'relative before:absolute before:-inset-y-0.5 before:inset-x-0 data-disabled:pointer-events-none',
        'motion-reduce:transition-none in-data-[motion=reduce]:transition-none',
        'forced-colors:outline forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2',
        className,
      )}
      {...props}
    />
  )
}

export function SwitchThumb({
  className,
  ...props
}: SwitchThumbProps): ReactElement {
  return (
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      className={cn(THUMB, className)}
      {...props}
    />
  )
}

export const Switch = {
  Root: SwitchRoot,
  Thumb: SwitchThumb,
} as const
