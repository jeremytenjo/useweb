import log from '../../../../../devtools/utils/log.js'

import figmaApi from './handlers/figmaApi/figmaApi.js'
import generateReactComponents from './handlers/generateReactComponents/generateReactComponents.js'
import createStorybookStory from './handlers/createStorybookStory/createStorybookStory.js'

export type UserOptionsProps = {
  personalAccessToken: string
  figmaFileId: string
  pageName: string
  outputDir?: string
  storyTitle?: string
}

export type GlobalDataProps = {
  userOptions: UserOptionsProps
  rootFigmaNode: any
}

export default async function generateCodeFromFigma(props: UserOptionsProps) {
  const {
    outputDir = 'FigmaToCode/stories/generatedComponents',
    storyTitle = 'FigmaToCode',
  } = props

  const userOptions: UserOptionsProps = {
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

  const globalData: GlobalDataProps = {
    userOptions,
    rootFigmaNode: res.figmaNode,
  }

  await generateReactComponents({
    globalData,
    figmaNode: globalData.rootFigmaNode,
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
