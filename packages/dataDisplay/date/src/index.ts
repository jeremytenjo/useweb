import daysjsLib, { type Dayjs } from 'dayjs'

export type DateProps = Dayjs

export type DateReturn = ReturnType<typeof date>

type InternalDateProps = string | number | Date | daysjsLib.Dayjs | null | undefined

/**
 * [Format](https://day.js.org/docs/en/display/format)
 *
 * [Plugins](https://day.js.org/docs/en/plugin/is-today)
 */
export default function date(props?: InternalDateProps) {
  const isValid = daysjsLib(props).isValid()

  console.log('isValid', isValid)
  console.log('props', props)

  const _props =
    typeof props === 'number' && isValid ? unixToIso({ unix: props }).iso : props

  return daysjsLib(_props)
}

export const dayjs = daysjsLib

/**
 * Returns current date in UNIX, perfect for current date timestamps
 */
export const getToday = () => {
  return Date.now()
}

export const getTodayInFirebaseCloudFunction = () => {
  return date(new Date())
}

export const getYesterday = () => {
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)

  return yesterday
}

export const unixToIso = (props: { unix: number }) => {
  const iso = date(dayjs.unix(props.unix))?.toISOString() as string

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

/**
 * Get the formatted date according to the string of tokens passed in.
 *
 * To escape characters, wrap them in square brackets (e.g. [MM]).
 *
 * @example
 * dayjs().format(); // => current date in ISO8601, without fraction seconds e.g. '2020-04-02T08:02:17-05:00'
 * dayjs('2019-01-25').format('[YYYYescape] YYYY-MM-DDTHH:mm:ssZ[Z]'); // 'YYYYescape 2019-01-25T00:00:00-02:00Z'
 * dayjs('2019-01-25').format('DD/MM/YYYY'); // '25/01/2019'
 */
export const formatDate = (props: {
  date: number | undefined | null | false
  format: string
}) => {
  if (!props.date) {
    return {
      date: '',
    }
  }

  const dateLength = String(props.date).length

  const formatted = date(
    dateLength > 10 ? props.date : new Date(props.date * 1000),
  ).format(props.format)

  return {
    date: formatted,
  }
}
