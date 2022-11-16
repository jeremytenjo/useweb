import { type GlobalDataProps } from '../..'
import log from '../../../../../../../devtools/utils/log.js'
import type FigmaNodeProps from '../../data/FigmaNodeProps'

export type GetProjectComponentsProps = {
  figmaNode: any
  globalData: GlobalDataProps
}

export default async function generateCommonComponents(props: GetProjectComponentsProps) {
  const successLogMessage = 'Generating project components'
  log.progress(successLogMessage)

  await generate({ figmaNode: props.figmaNode })

  log.success(successLogMessage)
  process.exit(0)
}

const generate = async (props: { figmaNode: FigmaNodeProps }) => {
  if (props.figmaNode.type === 'COMPONENT') {
    console.log(props.figmaNode.name)
  }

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
