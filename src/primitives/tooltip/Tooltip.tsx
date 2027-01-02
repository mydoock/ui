'use client'

import {
  type ReactElement,
  type ReactNode,
  useLayoutEffect,
  useState,
} from 'react'

import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import { motion } from 'motion/react'

import { cn } from '../../utils/cn'
import { useReducedMotion } from '../../utils/useReducedMotion'
import type {
  TooltipContentProps,
  TooltipHandle,
  TooltipProviderProps,
  TooltipRootProps,
  TooltipTriggerProps,
} from './Tooltip.types'

const TOOLTIP_DELAY_MS = 400

export const TOOLTIP_GLIDE_CLOSE_DELAY = 120

function TooltipProvider({
  delay = TOOLTIP_DELAY_MS,
  ...props
}: TooltipProviderProps): ReactElement {
  return <TooltipPrimitive.Provider delay={delay} {...props} />
}

function TooltipRoot<Payload>(props: TooltipRootProps<Payload>): ReactElement {
  return <TooltipPrimitive.Root data-slot="tooltip" {...props} />
}

function TooltipTrigger<Payload>(
  props: TooltipTriggerProps<Payload>,
): ReactElement {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />
}

export function useTooltipHandle<Payload>(): TooltipHandle<Payload> {
  const [handle] = useState(() => {
    return TooltipPrimitive.createHandle<Payload>()
  })
  return handle
}

const BUBBLE = cn(
  'relative max-w-64 rounded-lg px-2 py-1 text-xs font-medium leading-4 text-balance text-popover-foreground',
  'bg-popover hairline-ring ring-border forced-colors:outline-1',
)

const BUBBLE_MOTION = cn(
  'origin-(--transform-origin) transition-[opacity,scale] duration-125 ease-(--ease-out-strong)',
  'data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-ending-style:duration-100',
  'data-instant:transition-none',
)

const ARROW = cn(
  'flex fill-popover stroke-border',
  'data-[side=bottom]:-top-1.5',
  'data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180',
  'data-[side=left]:-right-2.25 data-[side=left]:rotate-90',
  'data-[side=right]:-left-2.25 data-[side=right]:-rotate-90',
)

const TOOLTIP_GLIDE = cn(
  'transition-[top,left,right,bottom,transform] duration-200 ease-(--ease-out-strong)',
  'data-closed:transition-none data-instant:transition-none',
)

const ARROW_GLIDE = cn(
  'transition-[left,top,opacity] duration-[200ms,200ms,125ms] ease-(--ease-out-strong)',
  'starting:opacity-0 data-instant:transition-none',
)

const GLIDE_LABEL_MAX_WIDTH = cn('max-w-62')

function positionerClassOf(glide: boolean) {
  return cn('z-50', glide && TOOLTIP_GLIDE)
}

function arrowClassOf(glide: boolean) {
  return cn(ARROW, glide && ARROW_GLIDE)
}

function TooltipBody({
  glide,
  children,
}: {
  glide: boolean
  children: ReactNode
}): ReactNode {
  const [content, setContent] = useState<HTMLDivElement | null>(null)
  const [size, setSize] = useState<{ width: number; height: number }>()
  useLayoutEffect(() => {
    if (!content) {
      return
    }
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.borderBoxSize[0]
      setSize({ width: box.inlineSize, height: box.blockSize })
    })
    observer.observe(content)
    return () => {
      observer.disconnect()
    }
  }, [content])

  if (!glide) {
    return children
  }
  return (
    <motion.div
      initial={false}
      animate={size}
      transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
      className="-m-1 overflow-hidden"
    >
      <div ref={setContent} className={cn('w-max p-1', GLIDE_LABEL_MAX_WIDTH)}>
        {children}
      </div>
    </motion.div>
  )
}

function TooltipContent({
  className,
  children,
  side = 'top',
  sideOffset = 8,
  align = 'center',
  glide = false,
  ...props
}: TooltipContentProps): ReactElement {
  const reduced = useReducedMotion()
  const animateGlide = glide && !reduced

  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        className={positionerClassOf(animateGlide)}
      >
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={cn(
            BUBBLE,
            reduced ? 'transition-none duration-0' : BUBBLE_MOTION,
            className,
          )}
          {...props}
        >
          <TooltipBody glide={animateGlide}>{children}</TooltipBody>
          <TooltipPrimitive.Arrow
            key={side}
            className={arrowClassOf(animateGlide)}
          >
            <svg width="12" height="6" viewBox="0 0 12 6" aria-hidden="true">
              <path d="M0 6 6 0l6 6Z" stroke="none" />
              <polyline points="0,6 6,0.5 12,6" fill="none" strokeWidth="1" />
            </svg>
          </TooltipPrimitive.Arrow>
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  )
}

export const Tooltip = {
  Provider: TooltipProvider,
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
} as const
