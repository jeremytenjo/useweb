import { type GlobalDataProps } from '../..'
import log from '../../../../../../../devtools/utils/log.js'

export type GetProjectComponentsProps = {
  figmaNode: any
  globalData: GlobalDataProps
}

// CANT use intil API returns component values https://forum.figma.com/t/component-not-found-when-swapping-identical-library/18388/10
export default async function getProjectComponents(props: GetProjectComponentsProps) {
  const successLogMessage = 'Generating project components'
  log.progress(successLogMessage)

  await generateProjectComponents({ figmaNode: props.figmaNode })

  log.success(successLogMessage)
  process.exit(0)
}

const generateProjectComponents = async ({ figmaNode }) => {
  console.log(figmaNode.name)

  if (figmaNode?.children) {
    await Promise.all(
      figmaNode.children.map(async (c) => {
        await generateProjectComponents({
          figmaNode: c,
        })
      }),
    )
  }
}
