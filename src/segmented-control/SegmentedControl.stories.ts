import { Monitor, Moon, Sun } from '@lucide/svelte'
import type { Meta, StoryObj } from '@storybook/svelte-vite'
import { useArgs } from 'storybook/preview-api'

import SegmentedControlComponent from './SegmentedControl.svelte'
import type { SegmentedControlProps } from './types.js'

type SegmentArgs = Pick<
  SegmentedControlProps,
  'size' | 'value' | 'disabled' | 'required' | 'name'
> & { icons?: boolean; disableDark?: boolean }

const args: SegmentArgs = {
  size: 'medium',
  value: 'system',
  name: 'appearance',
  disabled: false,
  required: false,
  icons: true,
  disableDark: false,
}

const meta: Meta = {
  title: 'Components/SegmentedControl',
  component: SegmentedControlComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    value: { control: 'select', options: ['none', 'light', 'dark', 'system'] },
    icons: { control: 'boolean' },
    disableDark: { control: 'boolean' },
  },
  render({ icons, disableDark, ...controls }: SegmentArgs, context) {
    const [, updateArgs] = useArgs<SegmentArgs>()
    const persian = context.globals.language === 'fa'
    const props: SegmentedControlProps = {
      ...controls,
      value: controls.value === 'none' ? '' : controls.value,
      class: 'max-w-[calc(100vw-2rem)]',
      label: persian ? 'ظاهر' : 'Appearance',
      options: [
        {
          value: 'light',
          icon: icons ? Sun : undefined,
          label: persian ? 'روشن' : 'Light',
        },
        {
          value: 'dark',
          icon: icons ? Moon : undefined,
          label: persian ? 'تیره' : 'Dark',
          disabled: disableDark,
        },
        {
          value: 'system',
          icon: icons ? Monitor : undefined,
          label: persian ? 'خودکار' : 'System',
        },
      ],
      onValueChange(value) {
        updateArgs({ value })
      },
    }
    return { Component: context.component, props }
  },
}

export default meta

export const SegmentedControl: StoryObj<SegmentArgs> = {}
