'use client'

import type { ReactElement } from 'react'

import { Field as Primitive } from '@base-ui/react/field'

import { cn } from '../../utils/cn'
import { useReducedMotion } from '../../utils/useReducedMotion'
import { labelVariants } from '../label/Label.variants'
import type {
  FieldDescriptionProps,
  FieldErrorProps,
  FieldLabelProps,
  FieldRootProps,
} from './Field.types'

function FieldRoot({ className, ...props }: FieldRootProps): ReactElement {
  return (
    <Primitive.Root
      data-slot="field"
      className={cn('group flex flex-col gap-1.5', className)}
      {...props}
    />
  )
}

function FieldLabel({ className, ...props }: FieldLabelProps): ReactElement {
  return (
    <Primitive.Label
      data-slot="field-label"
      className={cn(labelVariants(), className)}
      {...props}
    />
  )
}

function FieldDescription({
  className,
  ...props
}: FieldDescriptionProps): ReactElement {
  return (
    <Primitive.Description
      data-slot="field-description"
      className={cn('text-muted-foreground text-xs', className)}
      {...props}
    />
  )
}

function FieldError({ className, ...props }: FieldErrorProps): ReactElement {
  const reduced = useReducedMotion()

  return (
    <Primitive.Error
      data-slot="field-error"
      className={cn(
        'text-destructive-ink text-xs',
        !reduced &&
          'transition-[opacity,translate] duration-200 ease-(--ease-out-strong) data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:-translate-y-0.5 data-starting-style:opacity-0',
        className,
      )}
      {...props}
    />
  )
}

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Description: FieldDescription,
  Error: FieldError,
} as const
