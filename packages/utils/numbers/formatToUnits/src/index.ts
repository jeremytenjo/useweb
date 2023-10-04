import assert from '@useweb/assert'

export type FormatToUnitsProps = { number: number; precision?: number }

/**
 * Returns a number with a suffix eg. 1.2K or 1.2M or 1.2B or 1.2T
 */
export default function formatToUnits(props: FormatToUnitsProps) {
  assert({ props, requiredProps: ['number'] })

  const abbrev = ['', 'K', 'M', 'B', 'T']
  const unrangifiedOrder = Math.floor(Math.log10(Math.abs(props.number)) / 3)
  const order = Math.max(0, Math.min(unrangifiedOrder, abbrev.length - 1))
  const suffix = abbrev[order]
  const formated =
    (props.number / Math.pow(10, order * 3)).toFixed(
      props.precision === undefined ? 1 : props.precision,
    ) + suffix

  return { number: formated.replace('.0', '') }
}
