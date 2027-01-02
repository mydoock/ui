import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label as LabelComponent } from './Label'

const meta = {
  id: 'primitives-label',
  title: 'Primitives',
  component: LabelComponent,
  args: {
    children: 'Email notifications',
    className: '',
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Visible text that names the associated control.',
      table: {
        category: 'Content',
        defaultValue: { summary: 'Email notifications' },
        type: { summary: 'ReactNode' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional classes merged with the label recipe.',
      table: {
        category: 'Appearance',
        defaultValue: { summary: '' },
        type: { summary: 'string' },
      },
    },
  },
  render: args => {
    return (
      <div className="flex items-center gap-2">
        <input
          id="label-demo"
          type="checkbox"
          className="peer size-4 accent-primary"
          defaultChecked
        />
        <LabelComponent {...args} htmlFor="label-demo" />
      </div>
    )
  },
} satisfies Meta<typeof LabelComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Label: Story = {}
