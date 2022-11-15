import type FigmaNodeProps from '../../../data/FigmaNodeProps'

export type IsFigmaNodeVisibleProps = { figmaNode: FigmaNodeProps }

export default function isFigmaNodeVisible(props: IsFigmaNodeVisibleProps) {
  let isVisible = true

  if ('visible' in props.figmaNode) {
    if (!props.figmaNode?.visible) {
      isVisible = false
    }
  }

  return { isVisible }
}
