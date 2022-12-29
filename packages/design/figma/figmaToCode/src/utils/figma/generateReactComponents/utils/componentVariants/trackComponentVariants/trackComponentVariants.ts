import type FigmaNodeProps from '../../../../../../data/FigmaNodeProps.js'
import { global_figmaNodeIdsNotToCreateAdd } from '../../global_figmaNodeIdsToNotCreate/global_figmaNodeIdsToNotCreate.js'

export type TrackComponentVariantsProps = {
  figmaNode: FigmaNodeProps
  isComponentVariant: boolean
}

export default function trackComponentVariants(props: TrackComponentVariantsProps) {
  // add all children ids to figmaNodeIdsNotToCreate
  getAllChildrenIds({
    figmaNodeChildren: props.figmaNode.children,
    isComponentVariant: props.isComponentVariant,
  })
}

const getAllChildrenIds = (props: {
  figmaNodeChildren: FigmaNodeProps[]
  isComponentVariant: boolean
}) => {
  props?.figmaNodeChildren?.forEach((c) => {
    global_figmaNodeIdsNotToCreateAdd({ id: c.id, exclude: !props.isComponentVariant })

    if (c?.children?.length) {
      getAllChildrenIds({
        figmaNodeChildren: c.children,
        isComponentVariant: true,
      })
    }
  })
}
