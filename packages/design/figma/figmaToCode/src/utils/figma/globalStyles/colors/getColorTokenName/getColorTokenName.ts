import type { FigmaColorProps } from '../../../../../data/FigmaNodeProps.js'
import getHexFromObjectProps from '../../../getHexFromObjectProps/getHexFromObjectProps.js'
import getRgbaFromObject from '../../../getRgbaFromObject/getRgbaFromObject.js'

export type GetColorTokenNameProps = {
  figmaProjectStyles: {
    [key: string]: {
      key: string
      name: string
      styleType: string
      remote: boolean
      description: string
    }
  }
  colorTokens: {
    [key: string]: string | number
  }
  figmaColor: FigmaColorProps
  fillKey: string
}

export default function getColorTokenName(props: GetColorTokenNameProps) {
  // TODO get color from user tokens if rgba matches hex in user tokect color

  const rgba = getRgbaFromObject({ figmaColor: props.figmaColor })
  const hex = getHexFromObjectProps({ rgba: props.figmaColor })
  console.log({ rgba, hex })
  const data = 'hi'

  return data
}
