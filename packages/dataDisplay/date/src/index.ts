import daysjsLib, { type Dayjs } from 'dayjs'

export type DateProps = Dayjs

export type DateReturn = ReturnType<typeof date>

/**
 * [Format](https://day.js.org/docs/en/display/format)
 *
 * [Plugins](https://day.js.org/docs/en/plugin/is-today)
 */
export default function date(
  props?: string | number | Date | daysjsLib.Dayjs | null | undefined,
) {
  return daysjsLib(props)
}

export const dayjs = daysjsLib

/**
 * Returns current date in ISO, perfect for current date timestamps
 */
export const getDateTimestamp = () => {
  return Date.now()
}
