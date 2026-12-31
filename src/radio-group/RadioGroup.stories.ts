import type { Meta, StoryObj } from '@storybook/svelte-vite'
import { useArgs } from 'storybook/preview-api'

import RadioGroupComponent from './RadioGroup.svelte'
import type { RadioGroupProps } from './types.js'

type RadioArgs = Pick<
  RadioGroupProps,
  'size' | 'value' | 'disabled' | 'required' | 'name'
> & { disableLight?: boolean }

const args: RadioArgs = {
  size: 'medium',
  value: 'system',
  name: 'appearance',
  disabled: false,
  required: false,
  disableLight: false,
}

const meta: Meta = {
  title: 'Components/RadioGroup',
  component: RadioGroupComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    value: { control: 'select', options: ['none', 'system', 'light', 'dark'] },
    disableLight: { control: 'boolean' },
  },
  render({ disableLight, ...controls }: RadioArgs, context) {
    const [, updateArgs] = useArgs<RadioArgs>()
    const persian = context.globals.language === 'fa'
    const props: RadioGroupProps = {
      ...controls,
      value: controls.value === 'none' ? '' : controls.value,
      class: 'w-[min(20rem,calc(100vw-2rem))]',
      label: persian ? 'ظاهر' : 'Appearance',
      options: [
        {
          value: 'system',
          label: persian ? 'خودکار' : 'System',
          description: persian
            ? 'از تنظیمات دستگاه پیروی می‌کند.'
            : 'Follow your device settings.',
        },
        {
          value: 'light',
          label: persian ? 'روشن' : 'Light',
          disabled: disableLight,
        },
        { value: 'dark', label: persian ? 'تیره' : 'Dark' },
      ],
      onValueChange(value) {
        updateArgs({ value })
      },
    }
    return { Component: context.component, props }
  },
}

export default meta

export const RadioGroup: StoryObj<RadioArgs> = {}
