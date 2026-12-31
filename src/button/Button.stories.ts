import type { Meta, StoryObj } from '@storybook/svelte-vite'

import ButtonComponent from './Button.svelte'
import ButtonExample from './stories/ButtonExample.svelte'
import type { ButtonArgs } from './stories/types.js'

const args: ButtonArgs = {
  label: '',
  icon: 'none',
  variant: 'primary',
  size: 'medium',
  loading: false,
  disabled: false,
  fullWidth: false,
}

const meta: Meta = {
  title: 'Components/Button',
  component: ButtonComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
    },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    label: {
      control: 'text',
      description:
        'Leave blank for the localized label. Names the button in icon-only mode.',
    },
    icon: {
      control: { type: 'select', labels: { only: 'Icon only' } },
      options: ['none', 'leading', 'trailing', 'both', 'only'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
  render({ label, icon, ...controls }: ButtonArgs, context) {
    const persian = context.globals.language === 'fa'
    const content = label?.trim() || (persian ? 'ادامه' : 'Continue')
    return {
      Component: ButtonExample,
      props: { ...controls, icon, label: content },
    }
  },
}

export default meta

export const Button: StoryObj<ButtonArgs> = {}
