#!/usr/bin/env node

import fetch from 'node-fetch'

import log from '../../../../../devtools/utils/log.js'

export * from './helpers/GenerateFigmaNodeCode/GenerateFigmaNodeCode.js'

import { type FigmaToCodeConfigProps } from './handlers/getFigmaToCodeConfig/getFigmaToCodeConfig.js'
import getFigmaToCodeConfig from './handlers/getFigmaToCodeConfig/getFigmaToCodeConfig.js'
import type FigmaNodeProps from './data/FigmaNodeProps.js'
import figmaApi from './handlers/figmaApi/figmaApi.js'
import generatePageComponents from './handlers/generatePageComponents/generatePageComponents.js'
import generateCommonComponents from './handlers/generateCommonComponents/generateCommonComponents.js'
import getAllComponentsInPage from './handlers/getAllComponentsInPage/getAllComponentsInPage.js'

export { type FigmaToCodeConfigProps }

export type GlobalDataProps = {
  userOptions: FigmaToCodeConfigProps
  rootFigmaNode: FigmaNodeProps
  figmaFileUrl: string
  allComponentsInFigmaPage: FigmaNodeProps[]
  allFigmaNodes: FigmaNodeProps[]
}

export default async function generateCodeFromFigma(
  props: FigmaToCodeConfigProps | undefined = {} as any,
) {
  const figmaToCodeConfig = await getFigmaToCodeConfig()
  const userOptions: FigmaToCodeConfigProps = {
    ...figmaToCodeConfig,
    ...props,
  }

  const rootFigmaApiResult = await figmaApi({
    personalAccessToken: userOptions.personalAccessToken,
    fetch,
    figmaFileId: userOptions.figmaFileId,
    figmaPageName: userOptions.figmaPageName,
  })

  if (figmaToCodeConfig.filterRootFigmaNodes) {
    //eg filterRootFigmaNodes: ({ figmaNode }) => figmaNode.name.includes('Dropdown')
    const rootFigmaNodeChildren = rootFigmaApiResult.figmaNode.children.filter(
      (figmaNode: FigmaNodeProps) =>
        figmaToCodeConfig.filterRootFigmaNodes?.({ figmaNode }),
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
    allFigmaNodes: [],
  }

  const successLogMessage = `Generating code from ${rootFigmaApiResult.figmaProjectName} - ${rootFigmaApiResult.figmaNode.name} - ${globalData.figmaFileUrl}`

  log.progress(successLogMessage)

  const { allComponentsInFigmaPage, allFigmaNodes } = await getAllComponentsInPage({
    figmaNode: rootFigmaApiResult.figmaNode,
  })

  globalData.allComponentsInFigmaPage = allComponentsInFigmaPage
  globalData.allFigmaNodes = allFigmaNodes

  await generateCommonComponents({
    globalData,
    figmaNode: rootFigmaApiResult.figmaNode,
  })

  await generatePageComponents({
    globalData,
    rootFigmaApiResult,
  })

  log.success(successLogMessage)
}
