import fetch from 'node-fetch'

import type FigmaNodeProps from './data/FigmaNodeProps.js'
import figmaApi from './handlers/figmaApi/figmaApi.js'
import generateComponents from './handlers/generateComponents/generateComponents.js'
import getProjectStyles from './handlers/getProjectStyles/getProjectStyles.js'

export type UserOptionsProps = {
  personalAccessToken: string
  figmaFileId: string
  pageName: string
  outputPagesDir: string
  outputIconsDir: string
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
    outputPagesDir = 'FigmaToCode/stories/generatedComponents',
    storyTitle = 'FigmaToCode',
    outputIconsDir = 'src/lib/components/icons',
  } = props

  const userOptions: UserOptionsProps = {
    ...props,
    outputPagesDir,
    storyTitle,
    outputIconsDir,
  }

  const rootFigmaApiResult = await figmaApi({
    personalAccessToken: userOptions.personalAccessToken,
    fetch,
    figmaFileId: userOptions.figmaFileId,
    pageName: userOptions.pageName,
  })

  if (props.filterRootFigmaNodes) {
    //eg filterRootFigmaNodes: ({ figmaNode }) => figmaNode.name.includes('Dropdown')
    const rootFigmaNodeChildren = rootFigmaApiResult.figmaNode.children.filter(
      (figmaNode: FigmaNodeProps) => props.filterRootFigmaNodes?.({ figmaNode }),
    )
    rootFigmaApiResult.figmaNode.children = rootFigmaNodeChildren
  }

  const globalData: GlobalDataProps = {
    userOptions,
    rootFigmaNode: rootFigmaApiResult.figmaNode,
    figmaFileUrl: `https://www.figma.com/file/${
      userOptions.figmaFileId
    }/${rootFigmaApiResult.figmaProjectName.replace(/ /g, '-')}`,
  }

  await getProjectStyles({
    rawProjectStyles: rootFigmaApiResult.figmaProjectData.styles,
    globalData,
  })

  await generateComponents({
    globalData,
    rootFigmaApiResult,
  })
}
