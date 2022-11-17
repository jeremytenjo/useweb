import type FigmaNodeProps from '../../../../data/FigmaNodeProps.js'
import { type GlobalDataProps } from '../../../../index.js'
import generateReactComponents from '../../../../utils/figma/generateReactComponents/generateReactComponents.js'

export type GenerateComponentProps = {
  allComponentsInFigmaPage: FigmaNodeProps[]
  globalData: GlobalDataProps
}

export default async function generateComponents(props: GenerateComponentProps) {
  await Promise.all(
    props.allComponentsInFigmaPage.map(async (c) => {
      await generateReactComponents({
        globalData: props.globalData,
        figmaNode: c,
        outputDir: props.globalData.userOptions.outputComponentsDir,
        storyFolder: 'lib/components',
      })
    }),
  )
}
