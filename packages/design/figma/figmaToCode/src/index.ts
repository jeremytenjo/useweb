import fetch from 'node-fetch'

import log from '../../../../../devtools/utils/log.js'

import figmaApi from './handlers/figmaApi/figmaApi.js'
import generateReactComponents from './handlers/generateReactComponents/generateReactComponents.js'
import type FigmaNodeProps from './data/FigmaNodeProps.js'
import getProjectStyles from './handlers/getProjectStyles/getProjectStyles.js'

export type UserOptionsProps = {
  personalAccessToken: string
  figmaFileId: string
  pageName: string
  outputDir: string
  iconsDir: string
  storyTitle?: string
  overwrite?: boolean
  prettierConfig?: object
  filterRootFigmaNodes?: (props: { figmaNode: FigmaNodeProps }) => boolean
}

export type GlobalDataProps = {
  userOptions: UserOptionsProps
  rootFigmaNode: FigmaNodeProps
  figmaFileUrl: string
}

export default async function generateCodeFromFigma(props: UserOptionsProps) {
  const {
    outputDir = 'FigmaToCode/stories/generatedComponents',
    storyTitle = 'FigmaToCode',
    iconsDir = 'src/lib/components/icons',
  } = props

  const userOptions: UserOptionsProps = {
    ...props,
    outputDir,
    storyTitle,
    iconsDir,
  }

  const res = await figmaApi({
    personalAccessToken: userOptions.personalAccessToken,
    fetch,
    figmaFileId: userOptions.figmaFileId,
    pageName: userOptions.pageName,
  })

  if (props.filterRootFigmaNodes) {
    //eg filterRootFigmaNodes: ({ figmaNode }) => figmaNode.name.includes('Dropdown')
    const rootFigmaNodeChildren = res.figmaNode.children.filter(
      (figmaNode: FigmaNodeProps) => props.filterRootFigmaNodes?.({ figmaNode }),
    )
    res.figmaNode.children = rootFigmaNodeChildren
  }

  const globalData: GlobalDataProps = {
    userOptions,
    rootFigmaNode: res.figmaNode,
    figmaFileUrl: `https://www.figma.com/file/${
      userOptions.figmaFileId
    }/${res.figmaProjectName.replace(/ /g, '-')}`,
  }

  await getProjectStyles({ rawProjectStyles: res.figmaProjectData.styles, globalData })

  const successLogMessage = `Generating code for ${res.figmaProjectName} - ${res.figmaNode.name} from ${globalData.figmaFileUrl}`

  console.log(successLogMessage)

  await generateReactComponents({
    globalData,
    figmaNode: globalData.rootFigmaNode,
  })

  log.success(successLogMessage)
}
