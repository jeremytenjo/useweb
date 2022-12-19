export type GetFigmaNodeInChildrenProps = { data: any[]; id: string | number }

export default function getFigmaNodeInChildren(props: GetFigmaNodeInChildrenProps) {
  function iter(a) {
    if (a.id === props.id) {
      figmaNode = a
      return true
    }
    return Array.isArray(a.children) && a.children.some(iter)
  }

  let figmaNode
  props.data.some(iter)
  return { figmaNode }
}
