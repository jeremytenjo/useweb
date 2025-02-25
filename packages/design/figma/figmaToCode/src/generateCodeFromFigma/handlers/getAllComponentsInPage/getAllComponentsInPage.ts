import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'
import { type CommandLineArgsProps } from '../getCommandLineArgs/getCommandLineArgs.js'

export type GetAllComponentsInPageProps = {
  figmaNode: FigmaNodeProps
  cliArgs: CommandLineArgsProps
}

export default async function getAllComponentsInPage(props: GetAllComponentsInPageProps) {
  global.allFigmaNodes = []

  await getAllNodesInFigmaNodePageRaw({ figmaNode: props.figmaNode })

  const allFigmaNodes: FigmaNodeProps[] = global.allFigmaNodes
  const componentSets: FigmaNodeProps[] = allFigmaNodes.filter((n) => {
    return n.type === 'COMPONENT_SET'
  })
  const components: FigmaNodeProps[] = allFigmaNodes.filter((n) => {
    return n.type === 'COMPONENT'
  })
  const componentsWithoutComponentSetVariants: FigmaNodeProps[] = components.filter(
    (c) => {
      return componentSets.some((cs) => {
        return !cs.children.some((cc) => {
          return cc.id === c.id
        })
      })
    },
  )

  const componentSetsMainComponents: FigmaNodeProps[] = componentSets.map((cs) => {
    return {
      ...cs.children[0],
      name: cs.name,
      variants: cs.children,
    }
  })

  const addRawComponents = props?.cliArgs?.figmaUrl || props?.cliArgs?.enquireFigmaUrl

  const allComponentsInFigmaPage = [
    ...componentsWithoutComponentSetVariants,
    ...componentSetsMainComponents,
    ...(addRawComponents ? components : []),
  ]

  return { allComponentsInFigmaPage, allFigmaNodes }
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
