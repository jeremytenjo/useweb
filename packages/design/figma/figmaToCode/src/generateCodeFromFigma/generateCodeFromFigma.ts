import fetch from 'node-fetch'

import log from '../../../../../../devtools/utils/log.js'
import type FigmaNodeProps from '../data/FigmaNodeProps.js'

import figmaApi from './handlers/figmaApi/figmaApi.js'
import generatePageComponents from './handlers/generatePageComponents/generatePageComponents.js'
import generateCommonComponents from './handlers/generateCommonComponents/generateCommonComponents.js'
import getAllComponentsInPage from './handlers/getAllComponentsInPage/getAllComponentsInPage.js'
import getCommandLineArgs, {
  type CommandLineArgsProps,
} from './handlers/getCommandLineArgs/getCommandLineArgs.js'
import type { FigmaToCodeConfigProps } from './handlers/getFigmaToCodeConfig/getFigmaToCodeConfig.js'
import getFigmaToCodeConfig from './handlers/getFigmaToCodeConfig/getFigmaToCodeConfig.js'
import getFigmaNodeScreenshot from './handlers/getFigmaNodeScreenshot/getFigmaNodeScreenshot.js'

export { type FigmaToCodeConfigProps }

export type GlobalDataProps = {
  userOptions: FigmaToCodeConfigProps
  rootFigmaNode: FigmaNodeProps
  figmaFileUrl: string
  allComponentsInFigmaPage: FigmaNodeProps[]
  allFigmaNodes: FigmaNodeProps[]
  figmaProjectData: any
  cliArgs: CommandLineArgsProps
}

export default async function generateCodeFromFigma(
  props: FigmaToCodeConfigProps | undefined = {} as any,
) {
  console.log('Started generating components from Figma...')
  console.log(' ')

  const cliArgs = getCommandLineArgs()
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
    cliArgs,
    userOptions,
    rootFigmaNode: rootFigmaApiResult.figmaNode,
    figmaFileUrl: `https://www.figma.com/file/${
      userOptions.figmaFileId
    }/${rootFigmaApiResult.figmaProjectName.replace(/ /g, '-')}`,
    allComponentsInFigmaPage: [],
    allFigmaNodes: [],
    figmaProjectData: rootFigmaApiResult.figmaProjectData,
  }

  // getFigmaNodeScreenshot
  if (cliArgs.getFigmaNodeScreenshot) {
    return await getFigmaNodeScreenshot({
      globalData,
      figmaNode: rootFigmaApiResult.figmaNode,
    })
  }

  const successLogMessage = `Generating code from ${rootFigmaApiResult.figmaProjectName} - ${rootFigmaApiResult.figmaNode.name} - ${globalData.figmaFileUrl}`

  log.progress(successLogMessage)

  const { allComponentsInFigmaPage, allFigmaNodes } = await getAllComponentsInPage({
    figmaNode: rootFigmaApiResult.figmaNode,
    cliArgs,
  })

  globalData.allComponentsInFigmaPage = allComponentsInFigmaPage
  globalData.allFigmaNodes = allFigmaNodes

  if (userOptions.onlyCreatePages) {
    await generatePageComponents({
      globalData,
    })
    return log.success(successLogMessage)
  }

  const genCommonComponentsResult = userOptions.disableCommonComponentsCreation
    ? { noComponentsFound: false }
    : await generateCommonComponents({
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
