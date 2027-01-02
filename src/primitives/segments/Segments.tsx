'use client'

import { type ReactElement, useId, useSyncExternalStore } from 'react'

import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { motion } from 'motion/react'

import { cn } from '../../utils/cn'
import type { SegmentsProps } from './Segments.types'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotion(update: () => void): () => void {
  const media = window.matchMedia(reducedMotionQuery)
  const observer = new MutationObserver(update)

  observer.observe(document.documentElement, {
    attributeFilter: ['data-motion'],
  })
  media.addEventListener('change', update)

  return () => {
    observer.disconnect()
    media.removeEventListener('change', update)
  }
}

function reduceMotion(): boolean {
  return (
    document.documentElement.dataset.motion === 'reduce' ||
    window.matchMedia(reducedMotionQuery).matches
  )
}

function serverMotion(): boolean {
  return true
}

export function Segments<Value extends string>({
  value,
  segments,
  onValueChange,
  label,
  className,
  itemClassName,
}: SegmentsProps<Value>): ReactElement {
  const indicatorId = useId()
  const reduced = useSyncExternalStore(
    subscribeToMotion,
    reduceMotion,
    serverMotion,
  )

  function changeValue(next: unknown[]): void {
    const selected = segments.find(segment => {
      return segment.value === next[0] && !segment.isDisabled
    })

    if (selected) {
      onValueChange(selected.value)
    }
  }

  return (
    <ToggleGroup
      data-slot="toggle-group"
      aria-label={label}
      value={[value]}
      onValueChange={changeValue}
      className={cn(
        'inline-flex isolate w-fit max-w-full items-center gap-0.5 rounded-lg bg-foreground/5 p-0.5',
        className,
      )}
    >
      {segments.map(segment => {
        return (
          <Toggle
            key={segment.value}
            data-slot="toggle-group-item"
            value={segment.value}
            disabled={segment.isDisabled}
            className={cn(
              'relative inline-flex h-6 min-w-7 flex-auto cursor-pointer select-none items-center justify-center rounded-md px-2.5 text-xs font-medium text-muted-foreground outline-none',
              'transition-[color,background-color,box-shadow,scale] duration-150 ease-(--ease-out-strong) hover:bg-foreground/5 hover:text-foreground active:scale-[0.97]',
              'data-pressed:bg-transparent data-pressed:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/25 data-disabled:pointer-events-none data-disabled:opacity-50',
              'motion-reduce:transition-none motion-reduce:active:scale-100 in-data-[motion=reduce]:transition-none in-data-[motion=reduce]:active:scale-100',
              'forced-colors:data-pressed:outline forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2',
              itemClassName,
            )}
          >
            {value === segment.value && (
              <motion.span
                data-slot="toggle-group-indicator"
                aria-hidden="true"
                layoutId={indicatorId}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: 'spring', bounce: 0, duration: 0.3 }
                }
                className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.08)] hairline-ring ring-foreground/10 in-data-[theme=dark]:bg-foreground/9 in-data-[theme=dark]:ring-foreground/15 dark:in-data-[theme=system]:bg-foreground/9 dark:in-data-[theme=system]:ring-foreground/15"
              />
            )}
            {segment.label}
          </Toggle>
        )
      })}
    </ToggleGroup>
  )
}
