import { type GlobalDataProps } from '../../generateCodeFromFigma.js'
import log from '../../../../../../../../devtools/utils/log.js'
import generateReactComponents from '../../../utils/figma/generateReactComponents/generateReactComponents.js'

export type GenerateComponentsProps = {
  globalData: GlobalDataProps
  rootFigmaApiResult: any
}

export default async function generatePageComponents(props: GenerateComponentsProps) {
  const successLogMessage = `Generating pages`
  log.progress(successLogMessage)

  const figmaPageComponents = props.globalData.rootFigmaNode.children.filter((child) => {
    return (
      !props.globalData.allComponentsInFigmaPage.some((c) => c.id === child.id) &&
      child.type !== 'COMPONENT_SET'
    )
  })

  await generateReactComponents({
    globalData: props.globalData,
    figmaNode: {
      children: figmaPageComponents,
    } as any,
    outputDir: props.globalData.userOptions.outputPagesDir,
    storyFolder: 'pages',
  })

  log.success(successLogMessage)
}
