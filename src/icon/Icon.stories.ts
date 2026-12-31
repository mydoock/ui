import { ArrowRight, Search, Settings } from '@lucide/svelte'
import type { Meta, StoryObj } from '@storybook/svelte-vite'

import IconComponent from './Icon.svelte'
import type { IconProps } from './types.js'

const glyphs = { ArrowRight, Search, Settings }

const meta: Meta = {
  title: 'Components/Icon',
  component: IconComponent,
  args: { glyph: 'ArrowRight', size: 18, mirrorInRtl: true },
  argTypes: {
    glyph: { control: 'select', options: Object.keys(glyphs), mapping: glyphs },
    size: { control: 'inline-radio', options: [16, 18, 20, 24] },
    mirrorInRtl: {
      control: 'boolean',
      description: 'Enable for navigation arrows only.',
    },
  },
}

export default meta

export const Icon: StoryObj<IconProps> = {}
