import { type FigmaColorProps } from '../../../../../data/FigmaNodeProps.js'
import getHexFromObjectProps from '../../../getHexFromObjectProps/getHexFromObjectProps.js'
import getRgbaFromObject from '../../../getRgbaFromObject/getRgbaFromObject.js'

export type GetColorGlobalStyleProps = {
  usersThemeColorTokens: string
  figmaColor: FigmaColorProps
}

export default function getColorGlobalStyle(props: GetColorGlobalStyleProps) {
  // TODO get color from user tokens if rgba matches hex in user tokect color

  const rgba = getRgbaFromObject({ figmaColor: props.figmaColor })
  const hex = getHexFromObjectProps({ rgba: props.figmaColor })
  console.log({ rgba, hex })
  const data = 'hi'

  return data
}
