/**
 * Round color values so they are whole integers
 *
 */
export default function roundColorValue(quantity = '0.0', scale = 255) {
  if (scale < 0 || scale > 255) throw new Error('errorRoundColorValue')

  const MIN_VALUE = 0.0
  const MAX_VALUE = 1.0

  let _quantity = parseFloat(String(quantity))

  if (parseFloat(String(_quantity)) < MIN_VALUE) _quantity = MIN_VALUE
  if (parseFloat(String(_quantity)) > MAX_VALUE) _quantity = MAX_VALUE

  // We will assume this means the alpha channel or something similar
  if (scale <= 1.0) return parseFloat(_quantity.toFixed(2))

  return parseInt((parseFloat(String(_quantity)) * parseInt(String(scale))).toFixed(0))
}
