import type FigmaNodeProps from '../../../../../../data/FigmaNodeProps.js'
import trackComponentVariants from '../trackComponentVariants/trackComponentVariants.js'

export type GetIsComponentVariantProps = {
  figmaNode: FigmaNodeProps
}

export default function getIsComponentVariant(props: GetIsComponentVariantProps) {
  const isComponentVariant =
    props.figmaNode.type === 'COMPONENT' && props.figmaNode.name.includes('=')

  if (isComponentVariant) {
    trackComponentVariants({ figmaNode: props.figmaNode })
  }

  return { isComponentVariant }
}

export type GetIsComponentVariantReturn = ReturnType<typeof getIsComponentVariant>
