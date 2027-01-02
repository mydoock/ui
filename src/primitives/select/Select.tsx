'use client'

import type { ReactElement } from 'react'

import { Select as Primitive } from '@base-ui/react/select'

import { cn } from '../../utils/cn'
import { icon } from '../../utils/icon'
import { SelectedMark } from '../../utils/SelectedMark'
import { useReducedMotion } from '../../utils/useReducedMotion'
import {
  MENU_LABEL,
  MENU_POPUP,
  MENU_SEPARATOR,
  menuItem,
} from '../dropdown-menu/DropdownMenu.variants'
import type {
  SelectContentProps,
  SelectGroupProps,
  SelectItemProps,
  SelectLabelProps,
  SelectRootProps,
  SelectSeparatorProps,
  SelectTriggerProps,
  SelectValueProps,
} from './Select.types'
import { selectTriggerVariants } from './Select.variants'

function SelectRoot<Value, Multiple extends boolean | undefined = false>(
  props: SelectRootProps<Value, Multiple>,
): ReactElement {
  return <Primitive.Root {...props} />
}

function SelectTrigger({
  size = 'default',
  className,
  children,
  ...props
}: SelectTriggerProps): ReactElement {
  return (
    <Primitive.Trigger
      data-slot="select-trigger"
      className={cn(selectTriggerVariants({ size }), className)}
      {...props}
    >
      {children}
      <Primitive.Icon className="text-muted-foreground">
        <icon.ChevronsUpDown className="size-3.5" />
      </Primitive.Icon>
    </Primitive.Trigger>
  )
}

const SCROLL_ARROW = cn(
  'flex h-5 w-full cursor-default items-center justify-center text-muted-foreground [&_svg]:size-3.5',
)

function SelectContent({
  side = 'bottom',
  sideOffset = 6,
  align = 'start',
  alignItemWithTrigger = false,
  className,
  children,
  ...props
}: SelectContentProps): ReactElement {
  const reduced = useReducedMotion()

  return (
    <Primitive.Portal>
      <Primitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignItemWithTrigger={alignItemWithTrigger}
        className="z-50 outline-none"
      >
        <Primitive.Popup
          data-slot="select-content"
          className={cn(
            MENU_POPUP,
            'min-w-(--anchor-width)',
            reduced && 'transition-none',
            className,
          )}
          {...props}
        >
          <Primitive.ScrollUpArrow className={SCROLL_ARROW}>
            <icon.ChevronUp />
          </Primitive.ScrollUpArrow>
          <Primitive.List>{children}</Primitive.List>
          <Primitive.ScrollDownArrow className={SCROLL_ARROW}>
            <icon.ChevronDown />
          </Primitive.ScrollDownArrow>
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  )
}

function SelectItem({
  children,
  className,
  ...props
}: SelectItemProps): ReactElement {
  const reduced = useReducedMotion()

  return (
    <Primitive.Item
      data-slot="select-item"
      className={cn(menuItem(), 'pe-8', className)}
      {...props}
    >
      <Primitive.ItemText className="flex min-w-0 flex-1 items-center gap-2.5 truncate">
        {children}
      </Primitive.ItemText>
      <Primitive.ItemIndicator
        className={cn(
          'absolute inset-e-1.5 flex items-center transition-[scale,opacity] duration-150 ease-(--ease-out-strong) data-ending-style:scale-75 data-ending-style:opacity-0 data-starting-style:scale-75 data-starting-style:opacity-0',
          reduced && 'transition-none',
        )}
      >
        <SelectedMark />
      </Primitive.ItemIndicator>
    </Primitive.Item>
  )
}

function SelectValue({ className, ...props }: SelectValueProps): ReactElement {
  return (
    <Primitive.Value
      data-slot="select-value"
      className={cn('flex-1 truncate', className)}
      {...props}
    />
  )
}

function SelectGroup({ className, ...props }: SelectGroupProps): ReactElement {
  return (
    <Primitive.Group
      data-slot="select-group"
      className={cn('', className)}
      {...props}
    />
  )
}

function SelectLabel({ className, ...props }: SelectLabelProps): ReactElement {
  return (
    <Primitive.GroupLabel
      data-slot="select-label"
      className={cn(MENU_LABEL, className)}
      {...props}
    />
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectSeparatorProps): ReactElement {
  return (
    <Primitive.Separator
      data-slot="select-separator"
      className={cn(MENU_SEPARATOR, className)}
      {...props}
    />
  )
}

export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Content: SelectContent,
  Item: SelectItem,
  Group: SelectGroup,
  Label: SelectLabel,
  Separator: SelectSeparator,
} as const
