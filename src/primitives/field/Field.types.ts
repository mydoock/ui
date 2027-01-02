import type { Field as Primitive } from '@base-ui/react/field'

type WithClassName<Props> = Omit<Props, 'className'> & { className?: string }

export type FieldRootProps = WithClassName<Primitive.Root.Props>

export type FieldLabelProps = WithClassName<Primitive.Label.Props>

export type FieldDescriptionProps = WithClassName<Primitive.Description.Props>

export type FieldErrorProps = WithClassName<Primitive.Error.Props>
