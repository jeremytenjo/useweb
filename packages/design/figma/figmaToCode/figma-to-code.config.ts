import dotenv from 'dotenv'

import prettierConfig from '../../../../devtools/prettier/prettierConfig.cjs'

import { type FigmaToCodeConfigProps } from './src/generateCodeFromFigma/generateCodeFromFigma.js'

dotenv.config({ path: '.env.local' })

const personalAccessToken: string = process.env.FIGMA_API_PERSONAL_ACCESS_TOKEN as any

export default function figmaToCodeConfig(): FigmaToCodeConfigProps {
  return {
    personalAccessToken,
    figmaFileId: 'RtKeMMXoXeIytVrKIFhD5z',
    figmaPageName: 'Page 1',
    outputPagesDir: 'generatedComponents/pages',
    outputIconsDir: 'generatedComponents/icons',
    outputComponentsDir: 'generatedComponents/components',
    // optional
    storyTitlePrefix: 'design/FigmaToCode',
    overwrite: true,
    prettierConfig,
    // filterRootFigmaNodes(props) {
    //   return props.figmaNode.name === ''
    // },
  }
}
