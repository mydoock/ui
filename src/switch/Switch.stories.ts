import type { Meta, StoryObj } from '@storybook/svelte-vite'
import { useArgs } from 'storybook/preview-api'

import SwitchComponent from './Switch.svelte'
import type { SwitchProps } from './types.js'

type SwitchArgs = Partial<
  Pick<
    SwitchProps,
    | 'size'
    | 'label'
    | 'description'
    | 'checked'
    | 'disabled'
    | 'required'
    | 'name'
  >
> & { showDescription?: boolean }

const args: SwitchArgs = {
  label: '',
  description: '',
  showDescription: true,
  size: 'medium',
  checked: false,
  disabled: false,
  required: false,
  name: 'motion',
}

const meta: Meta = {
  title: 'Components/Switch',
  component: SwitchComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    label: {
      control: 'text',
      description: 'Leave blank for the localized label.',
    },
    description: { control: 'text' },
    showDescription: { control: 'boolean' },
    name: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  render(
    { label, description, showDescription, ...controls }: SwitchArgs,
    context,
  ) {
    const [, updateArgs] = useArgs<SwitchArgs>()
    const props: SwitchProps = {
      ...controls,
      description: showDescription
        ? description?.trim() ||
          (context.globals.language === 'fa'
            ? 'پویانمایی‌ها را محدود کنید'
            : 'Limit animated transitions')
        : undefined,
      label:
        label?.trim() ||
        (context.globals.language === 'fa' ? 'کاهش حرکت' : 'Reduce motion'),
      class: 'w-[min(20rem,calc(100vw-2rem))]!',
      onCheckedChange(checked) {
        updateArgs({ checked })
      },
    }

    return { Component: context.component, props }
  },
}

export default meta

export const Switch: StoryObj<SwitchArgs> = {}
