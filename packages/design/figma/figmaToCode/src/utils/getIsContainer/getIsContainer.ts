export type GetIsContainerProps = {
  type: 'FRAME' | 'VECTOR' | 'TEXT' | 'GROUP' | 'INSTANCE' | 'RECTANGLE' | 'ELLIPSE'
}

export default function getIsContainer(props: GetIsContainerProps) {
  const isContainer =
    props.type === 'FRAME' || props.type === 'GROUP' || props.type === 'INSTANCE'

  return isContainer
}
