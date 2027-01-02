'use client'

import { createContext, type ReactElement, useContext, useId } from 'react'

import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup as Group } from '@base-ui/react/toggle-group'
import { motion } from 'motion/react'

import { cn } from '../../utils/cn'
import { useReducedMotion } from '../../utils/useReducedMotion'
import type {
  ToggleGroupItemProps,
  ToggleGroupRootProps,
} from './ToggleGroup.types'
import { toggleGroupItemVariants } from './ToggleGroup.variants'

const GroupContext = createContext<
  Pick<ToggleGroupRootProps, 'size' | 'variant' | 'indicatorClassName'> & {
    layoutId?: string
    reduced: boolean
  }
>({ reduced: false })

function ToggleGroupRoot<Value extends string = string>({
  variant = 'default',
  size = 'default',
  travel = false,
  indicatorClassName,
  className,
  children,
  ...props
}: ToggleGroupRootProps<Value>): ReactElement {
  const id = useId()
  const reduced = useReducedMotion()
  const layoutId = travel && !props.multiple ? id : undefined

  return (
    <GroupContext.Provider
      value={{ variant, size, layoutId, indicatorClassName, reduced }}
    >
      <Group
        {...props}
        data-slot="toggle-group"
        data-variant={variant}
        className={cn(
          'inline-flex w-fit items-center gap-0.5 data-[orientation=vertical]:flex-col',
          layoutId && 'isolate',
          className,
        )}
      >
        {children}
      </Group>
    </GroupContext.Provider>
  )
}

function ToggleGroupItem<Value extends string = string>({
  variant,
  size,
  className,
  render,
  ...props
}: ToggleGroupItemProps<Value>): ReactElement {
  const group = useContext(GroupContext)
  const itemVariant = variant ?? group.variant
  const traveling = group.layoutId && !render

  return (
    <Toggle
      {...props}
      data-slot="toggle-group-item"
      className={cn(
        toggleGroupItemVariants({
          variant: itemVariant,
          size: size ?? group.size,
        }),
        group.reduced && 'transition-none active:scale-100',
        traveling &&
          'relative data-pressed:bg-transparent dark:data-pressed:bg-transparent',
        className,
      )}
      render={
        traveling
          ? (buttonProps, state) => {
              return (
                <button {...buttonProps}>
                  {state.pressed && (
                    <motion.span
                      aria-hidden
                      data-slot="toggle-group-indicator"
                      layoutId={group.layoutId}
                      transition={
                        group.reduced
                          ? { duration: 0 }
                          : { type: 'spring', bounce: 0, duration: 0.3 }
                      }
                      className={cn(
                        'pointer-events-none absolute inset-0 -z-10 rounded-[inherit]',
                        itemVariant === 'outline'
                          ? 'bg-foreground/5 dark:bg-foreground/9'
                          : 'bg-foreground/[0.07]',
                        group.indicatorClassName,
                      )}
                    />
                  )}
                  {buttonProps.children}
                </button>
              )
            }
          : render
      }
    />
  )
}

export const ToggleGroup = {
  Root: ToggleGroupRoot,
  Item: ToggleGroupItem,
} as const
