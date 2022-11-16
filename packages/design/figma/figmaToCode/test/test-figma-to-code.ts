import dotenv from 'dotenv'

import generateCodeFromFigma from '../src/index.js'
import prettierConfig from '../../../../../devtools/prettier/prettierConfig.cjs'

dotenv.config({ path: '.env.local' })

export default async function figmaToCode() {
  const personalAccessToken: string = process.env.FIGMA_API_PERSONAL_ACCESS_TOKEN as any

  await generateCodeFromFigma({
    personalAccessToken,
    // https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=102%3A103 Home Page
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
  })
}

figmaToCode()
