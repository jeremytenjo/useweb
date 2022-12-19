import fetch from 'node-fetch'

import log from '../../../../../../devtools/utils/log.js'
import type FigmaNodeProps from '../data/FigmaNodeProps.js'

import figmaApi from './handlers/figmaApi/figmaApi.js'
import generatePageComponents from './handlers/generatePageComponents/generatePageComponents.js'
import generateCommonComponents from './handlers/generateCommonComponents/generateCommonComponents.js'
import getAllComponentsInPage from './handlers/getAllComponentsInPage/getAllComponentsInPage.js'
import getCommandLineArgs from './handlers/getCommandLineArgs/getCommandLineArgs.js'
import { type FigmaToCodeConfigProps } from './handlers/getFigmaToCodeConfig/getFigmaToCodeConfig.js'
import getFigmaToCodeConfig from './handlers/getFigmaToCodeConfig/getFigmaToCodeConfig.js'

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
  const cliArgs = getCommandLineArgs()

  if (cliArgs.figmaUrl || cliArgs.enquireFigmaUrl)
    console.log('Creating component from figma URL')

  const figmaToCodeConfig = await getFigmaToCodeConfig({ cliArgs })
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
      (figmaNode: FigmaNodeProps) => {
        return figmaToCodeConfig.filterRootFigmaNodes?.({ figmaNode })
      },
    )

    if (!rootFigmaNodeChildren.length) {
      log.error(`Did not find figma nodes in your filterRootFigmaNodes filter`)
    }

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
    cliArgs,
  })

  globalData.allComponentsInFigmaPage = allComponentsInFigmaPage
  globalData.allFigmaNodes = allFigmaNodes

  const genCommonComponentsResult = await generateCommonComponents({
    globalData,
  })

  const genPagesResult = await generatePageComponents({
    globalData,
  })

  if (genCommonComponentsResult?.noComponentsFound && genPagesResult?.noPagesFound) {
    log.error('No pages and common components found')
  } else {
    log.success(successLogMessage)
  }
}
