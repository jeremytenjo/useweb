import log from '../../../../../devtools/utils/log.js'

import figmaApi from './handlers/figmaApi/figmaApi.js'
import generateReactComponents from './handlers/generateReactComponents/generateReactComponents.js'
import createStorybookStory from './handlers/createStorybookStory/createStorybookStory.js'

export type GenerateCodeFromFigmaProps = {
  personalAccessToken: string
  figmaFileId: string
  pageName: string
  outputDir?: string
  storyTitle?: string
}

export default async function generateCodeFromFigma(props: GenerateCodeFromFigmaProps) {
  const {
    outputDir = 'FigmaToCode/stories/generatedComponents',
    storyTitle = 'FigmaToCode',
  } = props
  const api = new figmaApi({
    personalAccessToken: props.personalAccessToken,
  })

  const res = await api.getFileNode({
    figmaFileId: props.figmaFileId,
    pageName: props.pageName,
  })

  console.log(
    `Generating code for ${res.figmaProjectName} - ${res.figmaPage.name} from https://www.figma.com/file/${props.figmaFileId}`,
  )

  await generateReactComponents({
    figmaComponent: res.figmaPage,
    outputDir,
    personalAccessToken: props.personalAccessToken,
    figmaFileId: props.figmaFileId,
  })

  await createStorybookStory({
    outputDir,
    figmaPage: res.figmaPage,
    storyTitle,
    personalAccessToken: props.personalAccessToken,
    figmaFileId: props.figmaFileId,
  })

  log.success(
    `Generated code for ${res.figmaProjectName} - ${res.figmaPage.name} from https://www.figma.com/file/${props.figmaFileId}`,
  )
}
