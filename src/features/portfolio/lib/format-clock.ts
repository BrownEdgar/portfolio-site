const DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
})

const TIME_FORMAT = new Intl.DateTimeFormat('en-US', {
  hour: '2-digit',
  minute: '2-digit',
})

export interface FormattedClock {
  date: string
  time: string
}

export const formatClock = (value: Date): FormattedClock => ({
  date: DATE_FORMAT.format(value),
  time: TIME_FORMAT.format(value),
})
