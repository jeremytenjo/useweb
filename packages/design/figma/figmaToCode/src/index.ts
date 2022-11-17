import fetch from 'node-fetch'

import type FigmaNodeProps from './data/FigmaNodeProps.js'
import figmaApi from './handlers/figmaApi/figmaApi.js'
import generatePageComponents from './handlers/generatePageComponents/generatePageComponents.js'
import generateCommonComponents from './handlers/generateCommonComponents/generateCommonComponents.js'
import getAllComponentsInPage from './handlers/generateCommonComponents/handlers/getAllComponentsInPage/getAllComponentsInPage.js'

export type UserOptionsProps = {
  personalAccessToken: string
  figmaFileId: string
  figmaPageName: string
  outputPagesDir: string
  outputIconsDir: string
  outputComponentsDir: string
  storyTitlePrefix?: string
  overwrite?: boolean
  prettierConfig?: object
  filterRootFigmaNodes?: (props: { figmaNode: FigmaNodeProps }) => boolean
}

export type GlobalDataProps = {
  userOptions: UserOptionsProps
  rootFigmaNode: FigmaNodeProps
  figmaFileUrl: string
  allComponentsInFigmaPage: FigmaNodeProps[]
}

export default async function generateCodeFromFigma(props: UserOptionsProps) {
  const userOptions: UserOptionsProps = {
    ...props,
  }

  const rootFigmaApiResult = await figmaApi({
    personalAccessToken: userOptions.personalAccessToken,
    fetch,
    figmaFileId: userOptions.figmaFileId,
    figmaPageName: userOptions.figmaPageName,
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
    allComponentsInFigmaPage: [],
  }

  const { allComponentsInFigmaPage } = await getAllComponentsInPage({
    figmaNode: rootFigmaApiResult.figmaNode,
  })

  globalData.allComponentsInFigmaPage = allComponentsInFigmaPage

  await generateCommonComponents({
    globalData,
    figmaNode: rootFigmaApiResult.figmaNode,
  })

  await generatePageComponents({
    globalData,
    rootFigmaApiResult,
  })
}
