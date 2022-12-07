// all opitons https://www.figma.com/developers/api
type FigmaNodeProps = {
  id: string
  name: string
  children: FigmaNodeProps[]
  fills: {
    blendMode?: string
    type?: string
    color?: FigmaColorProps
    imageRef: string
  }[]
  layoutPositioning: string
  layoutMode: 'HORIZONTAL' | 'VERTICAL'
  primaryAxisAlignItems: 'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN'
  strokeWeight: number
  primaryAxisSizingMode: 'FIXED' | 'AUTO'
  absoluteBoundingBox: {
    x: number
    y: number
    width: number
    height: number
  }
  characters: string
  visible: boolean
  componentId: string
  variants?: FigmaNodeProps[]
  styles?: any
  individualStrokeWeights?: {
    top: number
    right: number
    bottom: number
    left: number
  }
  type:
    | 'FRAME'
    | 'VECTOR'
    | 'TEXT'
    | 'GROUP'
    | 'INSTANCE'
    | 'RECTANGLE'
    | 'ELLIPSE'
    | 'LINE'
    | 'STAR'
    | 'REGULAR_POLYGON'
    | 'COMPONENT'
    | 'COMPONENT_SET'
}

export type FigmaColorProps = { r: number; g: number; b: number; a: number }

export default FigmaNodeProps
