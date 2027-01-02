'use client'
import type { ReactElement } from 'react'

import { Combobox as Primitive } from '@base-ui/react/combobox'

import { cn } from '../../utils/cn'
import { icon } from '../../utils/icon'
import { SelectedMark } from '../../utils/SelectedMark'
import { controlClasses } from '../../utils/shared-styles/control'
import { useReducedMotion } from '../../utils/useReducedMotion'
import {
  MENU_LABEL,
  MENU_POPUP,
  MENU_SEPARATOR,
  menuItem,
} from '../dropdown-menu/DropdownMenu.variants'
import { selectTriggerVariants } from '../select/Select.variants'
import type {
  ComboboxChipProps,
  ComboboxChipRemoveProps,
  ComboboxChipsProps,
  ComboboxClearProps,
  ComboboxContentProps,
  ComboboxEmptyProps,
  ComboboxGroupLabelProps,
  ComboboxGroupProps,
  ComboboxInputGroupProps,
  ComboboxInputProps,
  ComboboxItemProps,
  ComboboxListProps,
  ComboboxRootProps,
  ComboboxSelectTriggerProps,
  ComboboxSeparatorProps,
  ComboboxTriggerProps,
  ComboboxValueProps,
} from './Combobox.types'

function ComboboxRoot<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
>(props: ComboboxRootProps<Value, Multiple, Item>): ReactElement {
  return <Primitive.Root {...props} />
}
function ComboboxValue(props: ComboboxValueProps): ReactElement {
  return <Primitive.Value {...props} />
}

const ITEM_INDICATOR = cn(
  'absolute inset-e-1.5 flex items-center transition-[scale,opacity] duration-150 ease-(--ease-out-strong) data-ending-style:scale-75 data-ending-style:opacity-0 data-starting-style:scale-75 data-starting-style:opacity-0',
)

function ComboboxInputGroup({ className, ...props }: ComboboxInputGroupProps) {
  return (
    <Primitive.InputGroup
      data-slot="combobox-input-group"
      className={cn(
        controlClasses,
        'focus-within:border-foreground/30 focus-within:ring-ring/25 dark:focus-within:ring-ring/25 flex min-h-8 data-disabled:opacity-50 forced-colors:focus-within:outline-2 cursor-text flex-wrap items-center gap-1 px-1.5 py-1 focus-within:ring-[3px]',
        className,
      )}
      {...props}
    />
  )
}

function ComboboxInput({ className, ...props }: ComboboxInputProps) {
  return (
    <Primitive.Input
      data-slot="combobox-input"
      className={cn(
        'placeholder:text-muted-foreground/75 h-6 min-w-12 flex-1 bg-transparent px-1 text-base outline-none md:text-[13px]',
        className,
      )}
      {...props}
    />
  )
}

function ComboboxTrigger({
  className,
  children,
  ...props
}: ComboboxTriggerProps) {
  return (
    <Primitive.Trigger
      data-slot="combobox-trigger"
      className={cn(
        'text-muted-foreground hover:bg-foreground/5 focus-visible:ring-ring/25 ms-auto flex size-6 shrink-0 items-center justify-center rounded-md motion-reduce:transition-none in-data-[motion=reduce]:transition-none transition-colors duration-150 outline-none forced-colors:focus-visible:outline focus-visible:ring-[3px]',
        className,
      )}
      {...props}
    >
      {children ?? <icon.ChevronsUpDown className="size-3.5" />}
    </Primitive.Trigger>
  )
}

function ComboboxSelectTrigger({
  className,
  children,
  size = 'default',
  placeholder,
  ...props
}: ComboboxSelectTriggerProps) {
  const chosenValue = children ?? <ComboboxValue placeholder={placeholder} />

  return (
    <Primitive.Trigger
      data-slot="combobox-select-trigger"
      className={cn(selectTriggerVariants({ size }), className)}
      {...props}
    >
      <span data-slot="combobox-select-value" className="flex-1 truncate">
        {chosenValue}
      </span>
      <Primitive.Icon className="text-muted-foreground flex">
        <icon.ChevronsUpDown className="size-3.5" />
      </Primitive.Icon>
    </Primitive.Trigger>
  )
}

function ComboboxClear({
  className,
  label = 'Clear',
  ...props
}: ComboboxClearProps) {
  return (
    <Primitive.Clear
      data-slot="combobox-clear"
      aria-label={label}
      className={cn(
        'text-muted-foreground hover:bg-foreground/5 hover:text-foreground focus-visible:ring-ring/25 flex size-6 shrink-0 items-center justify-center rounded-md motion-reduce:transition-none in-data-[motion=reduce]:transition-none transition-colors duration-150 outline-none forced-colors:focus-visible:outline focus-visible:ring-[3px]',
        className,
      )}
      {...props}
    >
      <icon.X className="size-3.5" />
    </Primitive.Clear>
  )
}

function ComboboxChips({ className, ...props }: ComboboxChipsProps) {
  return (
    <Primitive.Chips
      data-slot="combobox-chips"
      className={cn('flex w-full flex-wrap items-center gap-1', className)}
      {...props}
    />
  )
}

function ComboboxChip({ className, ...props }: ComboboxChipProps) {
  return (
    <Primitive.Chip
      data-slot="combobox-chip"
      className={cn(
        'bg-card text-foreground hairline-ring ring-foreground/12 focus-within:ring-ring/50 data-highlighted:bg-foreground/5 flex h-6 cursor-default items-center gap-1 rounded-md ps-2 pe-0.5 text-xs font-medium shadow-[0_1px_1px_rgb(0_0_0/0.04)] outline-none',
        className,
      )}
      {...props}
    />
  )
}

function ComboboxChipRemove({ className, ...props }: ComboboxChipRemoveProps) {
  return (
    <Primitive.ChipRemove
      data-slot="combobox-chip-remove"
      className={cn(
        'text-muted-foreground hover:bg-foreground/5 hover:text-foreground flex size-5 focus-visible:ring-2 focus-visible:ring-ring forced-colors:focus-visible:outline items-center justify-center rounded-[5px] outline-none',
        className,
      )}
      {...props}
    >
      <icon.X className="size-3" />
    </Primitive.ChipRemove>
  )
}

function ComboboxContent({
  className,
  side = 'bottom',
  sideOffset = 6,
  align = 'start',
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxContentProps) {
  const reduced = useReducedMotion()
  return (
    <Primitive.Portal>
      <Primitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="z-50 outline-none"
      >
        <Primitive.Popup
          data-slot="combobox-content"
          className={cn(
            MENU_POPUP,
            reduced && 'transition-none',
            'w-(--anchor-width) max-w-(--available-width) overscroll-contain',
            className,
          )}
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  )
}

function ComboboxEmpty({ className, ...props }: ComboboxEmptyProps) {
  return (
    <Primitive.Empty
      data-slot="combobox-empty"
      className={cn(
        'text-muted-foreground px-2 py-6 text-center text-[13px] empty:hidden',
        className,
      )}
      {...props}
    />
  )
}

function ComboboxList({ className, ...props }: ComboboxListProps) {
  return (
    <Primitive.List
      data-slot="combobox-list"
      className={cn('outline-none', className)}
      {...props}
    />
  )
}

function ComboboxItem({ className, children, ...props }: ComboboxItemProps) {
  const reduced = useReducedMotion()
  return (
    <Primitive.Item
      data-slot="combobox-item"
      className={cn(menuItem(), 'pe-8', className)}
      {...props}
    >
      {children}
      <Primitive.ItemIndicator
        className={cn(ITEM_INDICATOR, reduced && 'transition-none')}
      >
        <SelectedMark />
      </Primitive.ItemIndicator>
    </Primitive.Item>
  )
}

function ComboboxGroup(props: ComboboxGroupProps) {
  return <Primitive.Group data-slot="combobox-group" {...props} />
}

function ComboboxGroupLabel({ className, ...props }: ComboboxGroupLabelProps) {
  return (
    <Primitive.GroupLabel
      data-slot="combobox-group-label"
      className={cn(MENU_LABEL, className)}
      {...props}
    />
  )
}

function ComboboxSeparator({ className, ...props }: ComboboxSeparatorProps) {
  return (
    <Primitive.Separator
      data-slot="combobox-separator"
      className={cn(MENU_SEPARATOR, className)}
      {...props}
    />
  )
}

export const Combobox = {
  Root: ComboboxRoot,
  Chip: ComboboxChip,
  ChipRemove: ComboboxChipRemove,
  Chips: ComboboxChips,
  Clear: ComboboxClear,
  Content: ComboboxContent,
  Empty: ComboboxEmpty,
  Group: ComboboxGroup,
  GroupLabel: ComboboxGroupLabel,
  Input: ComboboxInput,
  InputGroup: ComboboxInputGroup,
  Item: ComboboxItem,
  List: ComboboxList,
  SelectTrigger: ComboboxSelectTrigger,
  Separator: ComboboxSeparator,
  Trigger: ComboboxTrigger,
  Value: ComboboxValue,
} as const
