import type FigmaNodesTypes from '../../data/FigmaNodesTypes'

export type GetIsContainerProps = {
  type: FigmaNodesTypes
}

export default function getIsContainer(props: GetIsContainerProps) {
  const isContainer =
    props.type === 'FRAME' ||
    props.type === 'GROUP' ||
    props.type === 'INSTANCE' ||
    props.type === 'COMPONENT'
  return isContainer
}
