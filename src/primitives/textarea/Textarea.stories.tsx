import type { Meta, StoryObj } from '@storybook/react-vite'

import { Textarea as TextareaComponent } from './Textarea'

const meta = {
  id: 'primitives-textarea',
  title: 'Primitives',
  component: TextareaComponent,
  parameters: { layout: 'centered' },
  args: { 'disabled': false, 'aria-invalid': false },
  argTypes: {
    'disabled': {
      control: 'boolean',
      description: 'Disables the project description.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    'aria-invalid': {
      control: 'boolean',
      description: 'Marks the project description as invalid.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: (args, { globals }) => {
    const persian = globals.language === 'fa'
    return (
      <div className="w-80 max-w-full">
        <TextareaComponent
          {...args}
          aria-label={persian ? 'توضیحات پروژه' : 'Project description'}
          defaultValue={
            persian
              ? 'صفحه‌های جدید برای قیمت‌گذاری، مستندات و تغییرات.\nدر بخش اصلی به جای تصویر، یک نمونه زنده نمایش داده می‌شود.'
              : 'New pages for pricing, docs and the changelog.\nThe hero shows a live demo instead of a screenshot.'
          }
        />
      </div>
    )
  },
} satisfies Meta<typeof TextareaComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Textarea: Story = {}
