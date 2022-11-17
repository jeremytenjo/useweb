import { type GlobalDataProps } from '../../index.js'
import log from '../../../../../../../devtools/utils/log.js'
import generateReactComponents from '../../utils/figma/generateReactComponents/generateReactComponents.js'

export type GenerateComponentsProps = {
  globalData: GlobalDataProps
  rootFigmaApiResult: any
}

export default async function generatePageComponents(props: GenerateComponentsProps) {
  const successLogMessage = `Generating code for ${props.rootFigmaApiResult.figmaProjectName} - ${props.rootFigmaApiResult.figmaNode.name} from ${props.globalData.figmaFileUrl}`

  log.progress(successLogMessage)

  await generateReactComponents({
    globalData: props.globalData,
    figmaNode: props.globalData.rootFigmaNode,
    outputDir: props.globalData.userOptions.outputPagesDir,
    storyFolder: 'pages',
  })

  log.success(successLogMessage)
}
