import rgbHex from 'rgb-hex'

import getRgbaFromObject, {
  type GetRgbaFromObjectProps,
} from '../getRgbaFromObject/getRgbaFromObject.js'

export type GetHexFromObjectPropsProps = {
  rgba: GetRgbaFromObjectProps['figmaColor']
}

export default function getHexFromObjectProps(props: GetHexFromObjectPropsProps) {
  const rgba = getRgbaFromObject({ figmaColor: props.rgba })
  const hex = rgbHex(rgba.css)
  const css = `#${hex}`

  return { css, hex }
}
