import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from '../label/Label'
import { Checkbox as CheckboxComponent } from './Checkbox'

const meta = {
  id: 'primitives-checkbox',
  title: 'Primitives',
  component: CheckboxComponent.Root,
  args: {
    defaultChecked: true,
    disabled: false,
    indeterminate: false,
    required: false,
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
      description: 'Prevents changes to the checkbox.',
      table: {
        category: 'Behavior',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    indeterminate: {
      control: 'boolean',
      description: 'Shows the mixed selection state.',
      table: {
        category: 'State',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    required: {
      control: 'boolean',
      description: 'Marks the checkbox as required.',
      table: {
        category: 'Behavior',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
  },
  render: args => {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <CheckboxComponent.Root id="checkbox-assigned" {...args}>
            <CheckboxComponent.Indicator />
          </CheckboxComponent.Root>
          <Label htmlFor="checkbox-assigned">
            Email me when a task is assigned
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <CheckboxComponent.Root id="checkbox-weekends">
            <CheckboxComponent.Indicator />
          </CheckboxComponent.Root>
          <Label htmlFor="checkbox-weekends">
            Include weekends in estimates
          </Label>
        </div>
        <div className="flex items-center gap-2">
          <CheckboxComponent.Root
            id="checkbox-calendar"
            defaultChecked
            disabled
          >
            <CheckboxComponent.Indicator />
          </CheckboxComponent.Root>
          <Label htmlFor="checkbox-calendar">Sync with my calendar</Label>
        </div>
      </div>
    )
  },
} satisfies Meta<typeof CheckboxComponent.Root>

export default meta

type Story = StoryObj<typeof meta>

export const Checkbox: Story = {}
