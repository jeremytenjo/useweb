export type IsFigmaNodeVisibleProps = { figmaNode: any }

export default function isFigmaNodeVisible(props: IsFigmaNodeVisibleProps) {
  let isVisible = true

  if ('visible' in props.figmaNode) {
    if (!props.figmaNode?.visible) {
      isVisible = false
    }
  }

  return { isVisible }
}
