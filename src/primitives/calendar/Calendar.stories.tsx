import { getLocalTimeZone, today } from '@internationalized/date'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { I18nProvider } from 'react-aria-components'

import { RangeCalendar, Calendar as Single } from './Calendar'

const meta = {
  id: 'primitives-calendar',
  title: 'Primitives',
  component: Single,
  args: { isDisabled: false, isReadOnly: false },
  argTypes: {
    isDisabled: {
      control: 'boolean',
      description: 'Disable both calendars.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    isReadOnly: {
      control: 'boolean',
      description: 'Allow navigation without changing the selection.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: ({ isDisabled, isReadOnly }, { globals }) => {
    const persian = globals.language === 'fa'
    const start = today(getLocalTimeZone())

    return (
      <I18nProvider locale={persian ? 'fa-IR' : 'en-GB'}>
        <div className="flex flex-wrap justify-center gap-12">
          <Single
            aria-label={persian ? 'تاریخ سررسید' : 'Due date'}
            defaultValue={start}
            isDisabled={isDisabled}
            isReadOnly={isReadOnly}
          />
          <RangeCalendar
            aria-label={persian ? 'بازهٔ اسپرینت' : 'Sprint dates'}
            defaultValue={{ start, end: start.add({ days: 4 }) }}
            isDisabled={isDisabled}
            isReadOnly={isReadOnly}
          />
        </div>
      </I18nProvider>
    )
  },
} satisfies Meta<typeof Single>

export default meta

export const Calendar: StoryObj<typeof meta> = {}
