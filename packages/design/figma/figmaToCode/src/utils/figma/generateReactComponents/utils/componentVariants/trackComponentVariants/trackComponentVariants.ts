import type FigmaNodeProps from '../../../../../../data/FigmaNodeProps.js'
import { global_figmaNodeIdsNotToreateAdd } from '../../global_figmaNodeIdsToNotCreate/global_figmaNodeIdsToNotCreate.js'

export type TrackComponentVariantsProps = { figmaNode: FigmaNodeProps }

export default function trackComponentVariants(props: TrackComponentVariantsProps) {
  // add all children ids to figmaNodeIdsNotToCreate
  getAllChildrenIds({
    figmaNodeChildren: props.figmaNode.children,
  })
}

const getAllChildrenIds = (props: { figmaNodeChildren: FigmaNodeProps[] }) => {
  props.figmaNodeChildren.forEach((c) => {
    global_figmaNodeIdsNotToreateAdd({ id: c.id })
    if (c?.children?.length) {
      getAllChildrenIds({ figmaNodeChildren: c.children })
    }
  })
}
