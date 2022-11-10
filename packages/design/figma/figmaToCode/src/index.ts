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
  overwrite?: boolean
}

export type GlobalDataProps = {
  userOptions: UserOptionsProps
  rootFigmaNode: any
  figmaFileUrl: string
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

  const globalData: GlobalDataProps = {
    userOptions,
    rootFigmaNode: res.figmaNode,
    figmaFileUrl: `https://www.figma.com/file/${
      userOptions.figmaFileId
    }/${res.figmaProjectName.replace(/ /g, '-')}`,
  }

  console.log(
    `Generating code for ${res.figmaProjectName} - ${res.figmaNode.name} from ${globalData.figmaFileUrl}`,
  )

  await generateReactComponents({
    globalData,
    figmaNode: globalData.rootFigmaNode,
  })

  await createStorybookStory({
    globalData,
  })

  log.success(
    `Generated code for ${res.figmaProjectName} - ${res.figmaNode.name} from https://www.figma.com/file/${userOptions.figmaFileId}`,
  )
}
