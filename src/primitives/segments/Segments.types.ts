import type { ComponentProps, ReactNode } from 'react'

import type { Toggle } from '@base-ui/react/toggle'
import type { motion } from 'motion/react'

export interface SegmentsRootProps<Value extends string = string> {
  value: Value
  onValueChange: (value: Value) => void
  label: string
  className?: string
  children: ReactNode
}

export type SegmentsItemProps<Value extends string = string> = Omit<
  Toggle.Props<Value>,
  'className' | 'pressed' | 'defaultPressed' | 'onPressedChange'
> & {
  value: Value
  className?: string
}

export type SegmentsIndicatorProps = Omit<
  ComponentProps<typeof motion.span>,
  'layoutId' | 'transition'
>
