import type { GlobalDataProps } from '../../generateCodeFromFigma.js'
import log from '../../../../../../../../devtools/utils/log.js'
import generateReactComponents from '../../../utils/figma/generateReactComponents/generateReactComponents.js'

export type GenerateComponentsProps = {
  globalData: GlobalDataProps
}

export default async function generatePageComponents(props: GenerateComponentsProps) {
  const figmaPageComponents = props.globalData.rootFigmaNode.children.filter((child) => {
    return (
      !props.globalData.allComponentsInFigmaPage.some((c) => {
        return c.id === child.id
      }) &&
      (child.type === 'GROUP' || child.type === 'FRAME')
    )
  })

  if (!figmaPageComponents.length) {
    console.log(`No pages found`)
    return {
      noPagesFound: true,
    }
  }

  const successLogMessage = `Generating pages`
  log.progress(successLogMessage)

  await generateReactComponents({
    globalData: props.globalData,
    figmaNode: {
      children: figmaPageComponents,
    } as any,
    outputDir: props.globalData.userOptions.outputPagesDir,
    parentsArePages: true,
  })

  log.success(successLogMessage)
}
