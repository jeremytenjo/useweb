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
    pageName: 'Page 1',
    outputDir: 'generatedComponents',
    iconsDir: 'generatedComponents/icons',
    storyTitle: 'design/FigmaToCode',
    overwrite: true,
    prettierConfig,
    filterRootFigmaNodes: ({ figmaNode }) => figmaNode.name.includes('Dropdown'),
  })
}

figmaToCode()
