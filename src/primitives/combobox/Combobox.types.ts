import type { ReactNode } from 'react'

import type { Combobox as Primitive } from '@base-ui/react/combobox'

type Styled<Props> = Omit<Props, 'className'> & { className?: string }

export type ComboboxRootProps<
  Value = unknown,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = Primitive.Root.Props<Value, Multiple, Item>

export type ComboboxChipProps = Styled<Primitive.Chip.Props>

export type ComboboxChipRemoveProps = Styled<Primitive.ChipRemove.Props>

export type ComboboxChipsProps = Styled<Primitive.Chips.Props>

export type ComboboxClearProps = Styled<Primitive.Clear.Props> & {
  label?: string
}

export type ComboboxContentProps = Styled<Primitive.Popup.Props> &
  Pick<
    Primitive.Positioner.Props,
    'side' | 'sideOffset' | 'align' | 'alignOffset' | 'anchor'
  >

export type ComboboxEmptyProps = Styled<Primitive.Empty.Props>

export type ComboboxGroupProps = Styled<Primitive.Group.Props>

export type ComboboxGroupLabelProps = Styled<Primitive.GroupLabel.Props>

export type ComboboxInputProps = Styled<Primitive.Input.Props>

export type ComboboxInputGroupProps = Styled<Primitive.InputGroup.Props>

export type ComboboxItemProps = Styled<Primitive.Item.Props>

export type ComboboxListProps = Styled<Primitive.List.Props>

export type ComboboxSelectTriggerProps = Styled<Primitive.Trigger.Props> & {
  size?: 'sm' | 'default' | 'lg'
  placeholder?: ReactNode
}

export type ComboboxSeparatorProps = Styled<Primitive.Separator.Props>

export type ComboboxTriggerProps = Styled<Primitive.Trigger.Props>

export type ComboboxValueProps = Primitive.Value.Props
