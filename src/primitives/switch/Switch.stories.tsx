import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from '../label/Label'
import { Switch as SwitchComponent } from './Switch'

const meta = {
  id: 'primitives-switch',
  title: 'Primitives',
  component: SwitchComponent.Root,
  args: {
    defaultChecked: true,
    disabled: false,
  },
  argTypes: {
    defaultChecked: {
      control: 'boolean',
      description: 'Sets the initial checked state.',
      table: {
        category: 'State',
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Prevents changes to the switch.',
      table: {
        category: 'Behavior',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
  },
  render: (args, context) => {
    const persian = context.globals.language === 'fa'

    return (
      <div className="flex flex-col gap-3">
        <Label>
          <SwitchComponent.Root {...args}>
            <SwitchComponent.Thumb />
          </SwitchComponent.Root>
          {persian ? 'نمایش آخر هفته‌ها' : 'Show weekends'}
        </Label>
        <Label>
          <SwitchComponent.Root>
            <SwitchComponent.Thumb />
          </SwitchComponent.Root>
          {persian ? 'ارسال خلاصه روزانه' : 'Send a daily digest'}
        </Label>
        <Label>
          <SwitchComponent.Root disabled>
            <SwitchComponent.Thumb />
          </SwitchComponent.Root>
          {persian ? 'اشتراک‌گذاری با مهمانان' : 'Share with guests'}
        </Label>
      </div>
    )
  },
} satisfies Meta<typeof SwitchComponent.Root>

export default meta

type Story = StoryObj<typeof meta>

export const Switch: Story = {}
