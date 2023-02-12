import daysjs, { type Dayjs } from 'dayjs'

export type DateProps = Dayjs

/**
 * [Format](https://day.js.org/docs/en/display/format)
 *
 * [Plugins](https://day.js.org/docs/en/plugin/is-today)
 */
export default function date(
  props?: string | number | Date | daysjs.Dayjs | null | undefined,
) {
  return daysjs(props)
}

/**
 * Returns current date in ISO, prefect for current date timestamps
 */
export const getDateTimestamp = () => {
  return Date.parse(date(date().toString()).toISOString())
}
