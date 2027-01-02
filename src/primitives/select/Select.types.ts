import type { Select as Primitive } from '@base-ui/react/select'

type Styled<Props> = Omit<Props, 'className'> & { className?: string }

export type SelectRootProps<
  Value = unknown,
  Multiple extends boolean | undefined = false,
> = Primitive.Root.Props<Value, Multiple>

export type SelectTriggerProps = Styled<Primitive.Trigger.Props> & {
  size?: 'sm' | 'default' | 'lg'
}

export type SelectValueProps = Styled<Primitive.Value.Props>

export type SelectContentProps = Styled<Primitive.Popup.Props> &
  Pick<
    Primitive.Positioner.Props,
    'side' | 'sideOffset' | 'align' | 'alignItemWithTrigger'
  >

export type SelectItemProps = Styled<Primitive.Item.Props>

export type SelectGroupProps = Styled<Primitive.Group.Props>

export type SelectLabelProps = Styled<Primitive.GroupLabel.Props>

export type SelectSeparatorProps = Styled<Primitive.Separator.Props>
