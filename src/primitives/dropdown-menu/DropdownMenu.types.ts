import type { ComponentProps } from 'react'

import type { Menu } from '@base-ui/react/menu'

type WithClassName<Props> = Omit<Props, 'className'> & { className?: string }

export type DropdownMenuRootProps = Menu.Root.Props

export type DropdownMenuTriggerProps = Menu.Trigger.Props

export type DropdownMenuContentProps = WithClassName<Menu.Popup.Props> &
  Pick<Menu.Positioner.Props, 'side' | 'sideOffset' | 'align' | 'alignOffset'>

export type DropdownMenuGroupProps = Menu.Group.Props

export type DropdownMenuLabelProps = ComponentProps<'div'> & { inset?: boolean }

export type DropdownMenuGroupLabelProps = WithClassName<Menu.GroupLabel.Props>

export type DropdownMenuItemProps = WithClassName<Menu.Item.Props> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}

export type DropdownMenuCheckboxItemProps =
  WithClassName<Menu.CheckboxItem.Props>

export type DropdownMenuRadioGroupProps = Menu.RadioGroup.Props

export type DropdownMenuRadioItemProps = WithClassName<Menu.RadioItem.Props>

export type DropdownMenuSeparatorProps = WithClassName<Menu.Separator.Props>

export type DropdownMenuShortcutProps = ComponentProps<'span'>

export type DropdownMenuSubProps = Menu.SubmenuRoot.Props

export type DropdownMenuSubTriggerProps =
  WithClassName<Menu.SubmenuTrigger.Props> & { inset?: boolean }

export type DropdownMenuSubContentProps = DropdownMenuContentProps
