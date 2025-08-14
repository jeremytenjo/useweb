import type { DateProps } from '@useweb/date'
import date, { formatDate } from '@useweb/date'

export type GetHumanDateProps = {
  date: undefined | string | Date | DateProps | number
  showTime?: boolean
}

/**
 * Converts a date into a human-readable format.
 *
 * @returns An object containing the formatted human-readable date string
 * @returns returns.human - The formatted date string in "MMM DD, YYYY" format, with optional time "h:mm a."
 *
 * @example
 * ```tsx
 * // Basic usage without time
 * const result = getHumanDate({ date: new Date() })
 * console.log(result.human) // "Jan 15, 2024"
 *
 * // With time included
 * const resultWithTime = getHumanDate({
 *   date: new Date(),
 *   showTime: true
 * })
 * console.log(resultWithTime.human) // "Jan 15, 2024 2:30 PM"
 */
export default function getHumanDate(props: GetHumanDateProps) {
  let human: string | undefined = undefined

  if (props.date) {
    if (typeof props.date === 'number') {
      human = formatDate({
        date: props.date,
        format: `MMM DD, YYYY ${props.showTime ? 'h:mm a.' : ''}`,
      }).date
    } else {
      human = date(props.date).format(`MMM DD, YYYY ${props.showTime ? 'h:mm a.' : ''}`)
    }
  }

  return { human }
}

export type GetHumanDateReturn = ReturnType<typeof getHumanDate>
