import type { Meta, StoryObj } from '@storybook/svelte-vite'

import Example from './SwitchExample.svelte'

const meta = {
  title: 'Components/Switch',
  component: Example,
  args: { persian: false, label: '', checked: false },
  argTypes: { persian: { table: { disable: true } } },
  render(args, context) {
    return {
      Component: Example,
      props: { ...args, persian: context.globals.language === 'fa' },
    }
  },
} satisfies Meta<typeof Example>

export default meta

export const Switch: StoryObj<typeof meta> = {}
