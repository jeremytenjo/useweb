import dotenv from 'dotenv'

import prettierConfig from '../../../../devtools/prettier/prettierConfig.json'

dotenv.config({ path: '.env.local' })

const personalAccessToken = process.env.FIGMA_API_PERSONAL_ACCESS_TOKEN

export default function figmaToCodeConfig() {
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
