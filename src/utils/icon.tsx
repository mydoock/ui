import type { ComponentType, ReactElement } from 'react'

import {
  ArchiveIcon as ArchiveGlyph,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  Cancel01Icon,
  Link01Icon as LinkGlyph,
  MinusSignIcon,
  PinIcon as PinGlyph,
  Search01Icon,
  Tick02Icon,
  UnfoldMoreIcon,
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
  X: createIcon(Cancel01Icon, 'XIcon'),
  Search: createIcon(Search01Icon, 'SearchIcon'),
  ChevronUp: createIcon(ArrowUp01Icon, 'ChevronUpIcon'),
  ChevronDown: createIcon(ArrowDown01Icon, 'ChevronDownIcon'),
  ChevronsUpDown: createIcon(UnfoldMoreIcon, 'ChevronsUpDownIcon'),
  ChevronLeft: createIcon(ArrowLeft01Icon, 'ChevronLeftIcon'),
  ChevronRight: createIcon(ArrowRight01Icon, 'ChevronRightIcon'),
  Check: createIcon(Tick02Icon, 'CheckIcon'),
  Minus: createIcon(MinusSignIcon, 'MinusIcon'),
}

export const ArchiveIcon = createIcon(ArchiveGlyph, 'ArchiveIcon')
export const LinkIcon = createIcon(LinkGlyph, 'LinkIcon')
export const PinIcon = createIcon(PinGlyph, 'PinIcon')
