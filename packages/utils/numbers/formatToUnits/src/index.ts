import assert from '@useweb/assert'

export type FormatToUnitsProps = { number: number; precision?: number }

// https://stackoverflow.com/questions/9461621/format-a-number-as-2-5k-if-a-thousand-or-more-otherwise-900
/**
 * Returns a number with a suffix eg. 1.2K or 1.2M or 1.2B or 1.2T
 */
export default function formatToUnits(props: FormatToUnitsProps) {
  assert({ props, requiredProps: ['number'] })

  const si = [
    { value: 1e18, symbol: 'E' },
    { value: 1e15, symbol: 'P' },
    { value: 1e12, symbol: 'T' },
    { value: 1e9, symbol: 'B' },
    { value: 1e6, symbol: 'M' },
    { value: 1e3, symbol: 'K' },
    { value: 0, symbol: '' },
  ]
  const rx = /\.0+$|(\.[0-9]*[1-9])0+$/
  function divideNum(divider) {
    return (props.number / (divider || 1)).toFixed(
      props.precision === undefined ? 1 : props.precision,
    )
  }

  let i = si.findIndex(({ value }) => {
    return props.number >= value
  })
  if (+divideNum(si[i].value) >= 1e3 && si[i - 1]) {
    i -= 1
  }
  const { value, symbol } = si[i]
  const formatted = divideNum(value).replace(rx, '$1') + symbol

  return { number: formatted.replace('.0', '') }
}
