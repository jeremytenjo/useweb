import type FigmaNodeProps from '../../data/FigmaNodeProps'

export type GetIsContainerProps = {
  type: FigmaNodeProps['type']
}

export default function getIsContainer(props: GetIsContainerProps) {
  const isContainer =
    props.type === 'FRAME' ||
    props.type === 'GROUP' ||
    props.type === 'INSTANCE' ||
    props.type === 'COMPONENT'
  return isContainer
}
