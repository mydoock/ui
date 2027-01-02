import { isValidElement, type ReactElement } from 'react'

import { Button as ButtonPrimitive } from '@base-ui/react/button'

import { cn } from '../../utils/cn'
import type { ButtonProps } from './Button.types'
import { buttonVariants } from './Button.variants'

const LINK_ROLE = { role: 'link' } as const

const NO_ROLE = {}

function rendersLink(render: ButtonPrimitive.Props['render']): boolean {
  if (!isValidElement<{ href?: unknown }>(render)) {
    return false
  }

  return render.props.href !== undefined
}

/** Keep a button rendered as an anchor exposed as a link to assistive technology. */
function defaultRoleOf(
  render: ButtonPrimitive.Props['render'],
): typeof LINK_ROLE | typeof NO_ROLE {
  if (rendersLink(render)) {
    return LINK_ROLE
  }

  return NO_ROLE
}

export function Button({
  className,
  variant,
  size,
  ...props
}: ButtonProps): ReactElement {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...defaultRoleOf(props.render)}
      {...props}
    />
  )
}
