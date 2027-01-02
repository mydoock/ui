import type { ComponentType, ReactElement } from 'react'

import {
  ArrowRight01Icon,
  MinusSignIcon,
  Tick02Icon,
} from '@hugeicons/core-free-icons'
import {
  HugeiconsIcon,
  type HugeiconsIconProps,
  type IconSvgElement,
} from '@hugeicons/react'

type IconProps = Omit<HugeiconsIconProps, 'icon'>

const DEFAULT_STROKE_WIDTH = 1.75

function createIcon(
  glyph: IconSvgElement,
  displayName: string,
): ComponentType<IconProps> {
  function NamedIcon({
    strokeWidth = DEFAULT_STROKE_WIDTH,
    ...props
  }: IconProps): ReactElement {
    return (
      <HugeiconsIcon
        icon={glyph}
        strokeWidth={strokeWidth}
        aria-hidden="true"
        {...props}
      />
    )
  }

  NamedIcon.displayName = displayName

  return NamedIcon
}

export const icon = {
  ChevronRight: createIcon(ArrowRight01Icon, 'ChevronRightIcon'),
  Check: createIcon(Tick02Icon, 'CheckIcon'),
  Minus: createIcon(MinusSignIcon, 'MinusIcon'),
}
