import assert from '@useweb/assert'

export type FormatToUnitsProps = { number: number; precision?: number }

export default function formatToUnits(props: FormatToUnitsProps) {
  assert({ props, ignoreProps: ['precision'] })

  const abbrev = ['', 'K', 'M', 'B', 'T']
  const unrangifiedOrder = Math.floor(Math.log10(Math.abs(props.number)) / 3)
  const order = Math.max(0, Math.min(unrangifiedOrder, abbrev.length - 1))
  const suffix = abbrev[order]
  const formated =
    (props.number / Math.pow(10, order * 3)).toFixed(props.precision || 1) + suffix

  return { number: formated }
}
