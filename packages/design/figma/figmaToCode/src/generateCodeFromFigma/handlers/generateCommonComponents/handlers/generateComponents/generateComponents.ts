import type FigmaNodeProps from '../../../../../data/FigmaNodeProps.js'
import { type GlobalDataProps } from '../../../../generateCodeFromFigma.js'
import generateReactComponents from '../../../../../utils/figma/generateReactComponents/generateReactComponents.js'

export type GenerateComponentProps = {
  allComponentsInFigmaPage: FigmaNodeProps[]
  globalData: GlobalDataProps
}

export default async function generateComponents(props: GenerateComponentProps) {
  await generateReactComponents({
    globalData: props.globalData,
    figmaNode: {
      children: props.allComponentsInFigmaPage,
    } as any,
    outputDir: props.globalData.userOptions.outputComponentsDir,
    storyFolder: 'lib/components',
    forceGenerateComponents: true,
  })
}
