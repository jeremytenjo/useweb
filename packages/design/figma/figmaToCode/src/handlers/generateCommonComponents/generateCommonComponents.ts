import { type GlobalDataProps } from '../..'
import log from '../../../../../../../devtools/utils/log.js'
import type FigmaNodeProps from '../../data/FigmaNodeProps'

export type GetProjectComponentsProps = {
  figmaNode: FigmaNodeProps
  globalData: GlobalDataProps
}

export default async function generateCommonComponents(props: GetProjectComponentsProps) {
  const successLogMessage = 'Generating project components'
  log.progress(successLogMessage)

  global.allFigmaNodes = []

  await generate({ figmaNode: props.figmaNode })

  const allFigmaNodes: FigmaNodeProps[] = global.allFigmaNodes
  const componentSets: FigmaNodeProps[] = allFigmaNodes.filter(
    (n) => n.type === 'COMPONENT_SET',
  )
  const components: FigmaNodeProps[] = allFigmaNodes.filter((n) => n.type === 'COMPONENT')
  // TODO get componentsWithoutComponentSetVariants, remove component that are in component_sets
  const componentsWithoutComponentSetVariants: FigmaNodeProps[] = components.filter((c) =>
    componentSets.some((cs) => cs.id),
  )

  console.log(componentSets)
  console.log(components)

  log.success(successLogMessage)
  process.exit(0)
}

const generate = async (props: { figmaNode: FigmaNodeProps }) => {
  global.allFigmaNodes.push(props.figmaNode)

  if (props.figmaNode?.children) {
    await Promise.all(
      props.figmaNode.children.map(async (figmaNode) => {
        await generate({
          figmaNode,
        })
      }),
    )
  }
}
