import type FigmaNodesTypes from '../../../data/FigmaNodesTypes.js'

export type GetIsShapeProps = { type: FigmaNodesTypes }

export default function getIsShape(props: GetIsShapeProps) {
  const isShape =
    props.type === 'RECTANGLE' ||
    props.type === 'ELLIPSE' ||
    props.type === 'LINE' ||
    props.type === 'STAR' ||
    props.type === 'REGULAR_POLYGON'

  return isShape
}
