import type { Meta, StoryObj } from '@storybook/svelte-vite'

import Example from './ButtonExample.svelte'

const meta: Meta<typeof Example> = {
  title: 'Components/Button',
  component: Example,
  args: {
    persian: false,
    label: '',
    tone: 'primary',
    disabled: false,
    icon: true,
  },
  argTypes: {
    persian: { table: { disable: true } },
    tone: { control: 'select', options: ['primary', 'quiet'] },
  },
  render(args, context) {
    return {
      Component: Example,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
}

export default meta

export const Button: StoryObj = {}
