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
 * Returns current date in UNIX, perfect for current date timestamps
 */
export const getToday = () => {
  return Date.now()
}

export const getYesterday = () => {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)

  return yesterday
}

export const unixToIso = (props: { unix: number }) => {
  const iso = date(dayjs.unix(props.unix))?.toISOString()

  return {
    iso,
  }
}

export const isoToUnix = (props: { iso: string }) => {
  const unix = date(props.iso)?.unix()

  return {
    unix,
  }
}
