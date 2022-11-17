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

  await getAllNodesInFigmaNodePageRaw({ figmaNode: props.figmaNode })

  const allFigmaNodes: FigmaNodeProps[] = global.allFigmaNodes
  const componentSets: FigmaNodeProps[] = allFigmaNodes.filter(
    (n) => n.type === 'COMPONENT_SET',
  )
  const components: FigmaNodeProps[] = allFigmaNodes.filter((n) => n.type === 'COMPONENT')
  const componentsWithoutComponentSetVariants: FigmaNodeProps[] = components.filter((c) =>
    componentSets.some((cs) => !cs.children.some((cc) => cc.id === c.id)),
  )

  const componentSetsMainComponents: FigmaNodeProps[] = componentSets.map((cs) => ({
    ...cs.children[0],
    name: cs.name,
    variants: cs.children,
  }))

  const allComponentsInFigmaNode = [
    ...componentsWithoutComponentSetVariants,
    ...componentSetsMainComponents,
  ]

  console.log(allComponentsInFigmaNode.length)

  log.success(successLogMessage)
  process.exit(0)
}

const getAllNodesInFigmaNodePageRaw = async (props: { figmaNode: FigmaNodeProps }) => {
  global.allFigmaNodes.push(props.figmaNode)

  if (props.figmaNode?.children) {
    await Promise.all(
      props.figmaNode.children.map(async (figmaNode) => {
        await getAllNodesInFigmaNodePageRaw({
          figmaNode,
        })
      }),
    )
  }
}
