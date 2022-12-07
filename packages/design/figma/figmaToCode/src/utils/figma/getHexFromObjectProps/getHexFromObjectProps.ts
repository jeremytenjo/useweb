import rgbHex from 'rgb-hex'

import getRgbaFromObject, {
  type GetRgbaFromObjectProps,
} from '../getRgbaFromObject/getRgbaFromObject.js'

export type GetHexFromObjectPropsProps = GetRgbaFromObjectProps

export default function getHexFromObjectProps(props: GetHexFromObjectPropsProps) {
  const rgba = getRgbaFromObject(props)
  const hex = rgbHex(rgba.css)
  const css = `#${hex}`

  return { css, hex }
}
