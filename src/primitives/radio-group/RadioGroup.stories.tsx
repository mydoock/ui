import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from '../label/Label'
import { RadioGroup as RadioGroupComponent } from './RadioGroup'

const options = [
  { value: 'daily', en: 'Daily digest', fa: 'خلاصه روزانه' },
  { value: 'weekly', en: 'Weekly digest', fa: 'خلاصه هفتگی' },
  { value: 'none', en: 'No digest', fa: 'بدون خلاصه' },
]

const meta = {
  id: 'primitives-radio-group',
  title: 'Primitives',
  component: RadioGroupComponent.Root<string>,
  args: {
    defaultValue: 'weekly',
    disabled: false,
    readOnly: false,
    required: false,
  },
  argTypes: {
    defaultValue: {
      control: 'select',
      options: options.map(option => {
        return option.value
      }),
      description: 'Sets the initial choice on mount.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'weekly' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables all choices.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    readOnly: {
      control: 'boolean',
      description: 'Keeps the selection fixed while allowing focus.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    required: {
      control: 'boolean',
      description: 'Requires a selection for form submission.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: (args, { globals }) => {
    const persian = globals.language === 'fa'

    return (
      <RadioGroupComponent.Root
        {...args}
        aria-label={persian ? 'تناوب دریافت خلاصه' : 'Digest frequency'}
      >
        {options.map(option => {
          return (
            <Label
              key={option.value}
              className="has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50"
            >
              <RadioGroupComponent.Item value={option.value}>
                <RadioGroupComponent.Indicator />
              </RadioGroupComponent.Item>
              {persian ? option.fa : option.en}
            </Label>
          )
        })}
      </RadioGroupComponent.Root>
    )
  },
} satisfies Meta<typeof RadioGroupComponent.Root<string>>

export default meta

type Story = StoryObj<typeof meta>

export const RadioGroup: Story = {}
