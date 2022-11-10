import log from '../../../../../devtools/utils/log.js'

import figmaApi from './handlers/figmaApi/figmaApi.js'
import generateReactComponents from './handlers/generateReactComponents/generateReactComponents.js'
import createStorybookStory from './handlers/createStorybookStory/createStorybookStory.js'

export type UserOptions = {
  personalAccessToken: string
  figmaFileId: string
  pageName: string
  outputDir?: string
  storyTitle?: string
}

export default async function generateCodeFromFigma(props: UserOptions) {
  const {
    outputDir = 'FigmaToCode/stories/generatedComponents',
    storyTitle = 'FigmaToCode',
  } = props

  const userOptions: UserOptions = {
    ...props,
    outputDir,
    storyTitle,
  }

  const api = new figmaApi({
    personalAccessToken: userOptions.personalAccessToken,
  })

  const res = await api.getFileNode({
    figmaFileId: userOptions.figmaFileId,
    pageName: userOptions.pageName,
  })

  console.log(
    `Generating code for ${res.figmaProjectName} - ${res.figmaNode.name} from https://www.figma.com/file/${userOptions.figmaFileId}`,
  )

  await generateReactComponents({
    figmaNode: res.figmaNode,
    outputDir,
    personalAccessToken: userOptions.personalAccessToken,
    figmaFileId: userOptions.figmaFileId,
  })

  await createStorybookStory({
    outputDir,
    figmaNode: res.figmaNode,
    storyTitle,
    personalAccessToken: userOptions.personalAccessToken,
    figmaFileId: userOptions.figmaFileId,
  })

  log.success(
    `Generated code for ${res.figmaProjectName} - ${res.figmaNode.name} from https://www.figma.com/file/${userOptions.figmaFileId}`,
  )
}
