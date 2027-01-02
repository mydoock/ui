'use client'

import type { ReactElement } from 'react'

import { Menu as MenuPrimitive } from '@base-ui/react/menu'

import { cn } from '../../utils/cn'
import { icon } from '../../utils/icon'
import { useReducedMotion } from '../../utils/useReducedMotion'
import type {
  DropdownMenuCheckboxItemProps,
  DropdownMenuContentProps,
  DropdownMenuGroupLabelProps,
  DropdownMenuGroupProps,
  DropdownMenuItemProps,
  DropdownMenuLabelProps,
  DropdownMenuRadioGroupProps,
  DropdownMenuRadioItemProps,
  DropdownMenuRootProps,
  DropdownMenuSeparatorProps,
  DropdownMenuShortcutProps,
  DropdownMenuSubContentProps,
  DropdownMenuSubProps,
  DropdownMenuSubTriggerProps,
  DropdownMenuTriggerProps,
} from './DropdownMenu.types'
import {
  MENU_LABEL,
  MENU_POPUP,
  MENU_SEPARATOR,
  MENU_SHORTCUT,
  menuItem,
} from './DropdownMenu.variants'

function SelectedMark(): ReactElement {
  return (
    <span
      data-slot="selected-mark"
      aria-hidden="true"
      className="chip-3d inline-flex size-4.5 shrink-0 items-center justify-center rounded-full [--chip:var(--primary)] forced-colors:outline"
    >
      <icon.Check strokeWidth={2.5} className="size-3 text-current" />
    </span>
  )
}
const ITEM_INDICATOR = cn(
  'absolute inset-e-1.5 flex items-center transition-[scale,opacity] duration-150 ease-(--ease-out-strong) data-ending-style:scale-75 data-ending-style:opacity-0 data-starting-style:scale-75 data-starting-style:opacity-0',
)

function DropdownMenuRoot(props: DropdownMenuRootProps): ReactElement {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuTrigger(props: DropdownMenuTriggerProps): ReactElement {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  className,
  side = 'bottom',
  sideOffset = 6,
  align = 'start',
  alignOffset = 0,
  ...props
}: DropdownMenuContentProps): ReactElement {
  const reduced = useReducedMotion()
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className="z-50 outline-none"
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(MENU_POPUP, reduced && 'transition-none', className)}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function DropdownMenuGroup(props: DropdownMenuGroupProps): ReactElement {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: DropdownMenuLabelProps): ReactElement {
  return (
    <div
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(MENU_LABEL, 'data-inset:ps-8', className)}
      {...props}
    />
  )
}

function DropdownMenuGroupLabel({
  className,
  ...props
}: DropdownMenuGroupLabelProps): ReactElement {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-group-label"
      className={cn(MENU_LABEL, className)}
      {...props}
    />
  )
}

function DropdownMenuItem({
  className,
  inset,
  variant = 'default',
  ...props
}: DropdownMenuItemProps): ReactElement {
  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(menuItem({ variant }), 'data-inset:ps-8', className)}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}: DropdownMenuCheckboxItemProps): ReactElement {
  const reduced = useReducedMotion()
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(menuItem(), 'pe-8', className)}
      {...props}
    >
      {children}
      <MenuPrimitive.CheckboxItemIndicator
        className={cn(ITEM_INDICATOR, reduced && 'transition-none')}
      >
        <SelectedMark />
      </MenuPrimitive.CheckboxItemIndicator>
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup(
  props: DropdownMenuRadioGroupProps,
): ReactElement {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: DropdownMenuRadioItemProps): ReactElement {
  const reduced = useReducedMotion()
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(menuItem(), 'pe-8', className)}
      {...props}
    >
      {children}
      <MenuPrimitive.RadioItemIndicator
        className={cn(ITEM_INDICATOR, reduced && 'transition-none')}
      >
        <SelectedMark />
      </MenuPrimitive.RadioItemIndicator>
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: DropdownMenuSeparatorProps): ReactElement {
  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn(MENU_SEPARATOR, className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: DropdownMenuShortcutProps): ReactElement {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(MENU_SHORTCUT, className)}
      {...props}
    />
  )
}

function DropdownMenuSub(props: DropdownMenuSubProps): ReactElement {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: DropdownMenuSubTriggerProps): ReactElement {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        menuItem(),
        'data-popup-open:bg-foreground/5 data-inset:ps-8',
        className,
      )}
      {...props}
    >
      {children}
      <icon.ChevronRight className="ms-auto size-3.5 rtl:rotate-180" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  sideOffset = 2,
  alignOffset = -4,
  ...props
}: DropdownMenuSubContentProps): ReactElement {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      side="inline-end"
      sideOffset={sideOffset}
      alignOffset={alignOffset}
      className={cn('min-w-40', className)}
      {...props}
    />
  )
}

export const DropdownMenu = {
  Root: DropdownMenuRoot,
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  Group: DropdownMenuGroup,
  Label: DropdownMenuLabel,
  GroupLabel: DropdownMenuGroupLabel,
  Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem,
  RadioGroup: DropdownMenuRadioGroup,
  RadioItem: DropdownMenuRadioItem,
  Separator: DropdownMenuSeparator,
  Shortcut: DropdownMenuShortcut,
  Sub: DropdownMenuSub,
  SubTrigger: DropdownMenuSubTrigger,
  SubContent: DropdownMenuSubContent,
} as const
