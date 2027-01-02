import type {
  CalendarProps as CalendarRacProps,
  DateValue,
  RangeCalendarProps as RangeCalendarRacProps,
} from 'react-aria-components'

export type CalendarProps<T extends DateValue> = Omit<
  CalendarRacProps<T>,
  'className' | 'children'
> & {
  className?: string
}

export type RangeCalendarProps<T extends DateValue> = Omit<
  RangeCalendarRacProps<T>,
  'className' | 'children'
> & {
  className?: string
}
