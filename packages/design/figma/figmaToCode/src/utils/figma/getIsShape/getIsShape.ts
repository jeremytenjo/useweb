import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'

export type GetIsShapeProps = { type: FigmaNodeProps['type'] }

export default function getIsShape(props: GetIsShapeProps) {
  const isShape =
    props.type === 'RECTANGLE' ||
    props.type === 'ELLIPSE' ||
    props.type === 'LINE' ||
    props.type === 'STAR' ||
    props.type === 'REGULAR_POLYGON'

  return isShape
}
