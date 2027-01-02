import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from '../label/Label'
import { Select as Picker } from './Select'

const meta = {
  id: 'primitives-select',
  title: 'Primitives',
  component: Picker.Root,
  parameters: { layout: 'centered' },
  args: { disabled: false },
  argTypes: {
    disabled: {
      description: 'Disables priority selection.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: ({ disabled }, { globals }) => {
    const persian = globals.language === 'fa'
    const items = [
      { value: 'urgent', label: persian ? 'فوری' : 'Urgent' },
      { value: 'high', label: persian ? 'زیاد' : 'High' },
      { value: 'medium', label: persian ? 'متوسط' : 'Medium' },
      { value: 'low', label: persian ? 'کم' : 'Low' },
    ]

    return (
      <div className="flex w-80 max-w-full flex-col gap-1.5">
        <Label htmlFor="priority">{persian ? 'اولویت' : 'Priority'}</Label>
        <Picker.Root defaultValue="medium" items={items} disabled={disabled}>
          <Picker.Trigger id="priority">
            <Picker.Value />
          </Picker.Trigger>
          <Picker.Content>
            {items.map(({ label, value }) => {
              return (
                <Picker.Item key={value} value={value}>
                  {label}
                </Picker.Item>
              )
            })}
          </Picker.Content>
        </Picker.Root>
      </div>
    )
  },
} satisfies Meta<typeof Picker.Root>

export default meta

export const Select: StoryObj<typeof meta> = {}
