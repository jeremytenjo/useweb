import path from 'path'

import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'
import getFileNodeData from '../../../utils/figma/figmaApi/getFileNodeData/getFileNodeData.js'
import { type CommandLineArgsProps } from '../getCommandLineArgs/getCommandLineArgs.js'
import log from '../../../../../../../../devtools/utils/log.js'

import enquireOptions from './handlers/enquireOptions/enquireOptions.js'
import enquireFigmaUrl from './handlers/enquireFigmaUrl/enquireFigmaUrl.js'

export type FigmaToCodeConfigProps = {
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

export type GetFigmaToCodeConfigProps = {
  cliArgs: CommandLineArgsProps
}

export default async function getFigmaToCodeConfig(
  props: GetFigmaToCodeConfigProps,
): Promise<any> {
  const allFigmaOptionsDefined =
    props.cliArgs.figmaNodeId && props.cliArgs.figmaFileId && props.cliArgs.figmaPageName
  let figmaToCodeConfigFunction: any = undefined

  try {
    const { default: tsConfig } = await import(
      path.join(process.cwd(), props.cliArgs.config || 'figma-to-code.config.ts')
    )
    figmaToCodeConfigFunction = tsConfig
  } catch (e) {
    const { default: jsConfig } = await import(
      path.join(process.cwd(), props.cliArgs.config || 'figma-to-code.config.js')
    )
    figmaToCodeConfigFunction = jsConfig
  }

  if (!figmaToCodeConfigFunction) {
    throw new Error('figma-to-code.config.(ts|js)')
  }

  const figmaToCodeConfig: FigmaToCodeConfigProps = await figmaToCodeConfigFunction()

  // Generate component from figma URL
  if (props.cliArgs.figmaUrl || props.cliArgs.enquireFigmaUrl) {
    console.clear()
    console.log('Creating component from figma URL')

    const figmaUrl = props.cliArgs.figmaUrl || (await enquireFigmaUrl()).figmaUrl

    if (!figmaUrl) log.error('Missing Figma URL')

    const figmaFileId = figmaUrl.split('file/')[1].split('/')[0]
    const { fileNodeData }: any = await getFileNodeData({
      figmaFileId,
      personalAccessToken: figmaToCodeConfig.personalAccessToken,
    })
    const figmaNodeId = figmaUrl.split('node-id=')[1].split('&t=')[0].replace('%3A', ':')

    let figmaPageName: boolean | string = false

    await Promise.all(
      fileNodeData.document.children.map((figmaPage: FigmaNodeProps) => {
        const figmaPageParent = getFigmaNodeInChildren(figmaPage.children, figmaNodeId)
        if (figmaPageParent.figmaNode) {
          figmaPageName = figmaPage.name
        }
      }),
    )
    function getFigmaNodeInChildren(data, id) {
      function iter(a) {
        if (a.id === id) {
          figmaNode = a
          return true
        }
        return Array.isArray(a.children) && a.children.some(iter)
      }

      let figmaNode
      data.some(iter)
      return { figmaNode }
    }

    if (figmaPageName && figmaFileId) {
      figmaToCodeConfig.figmaFileId = figmaFileId
      figmaToCodeConfig.figmaPageName = figmaPageName
      figmaToCodeConfig.filterRootFigmaNodes = ({ figmaNode }) => {
        return figmaNode.id === figmaNodeId
      }

      return figmaToCodeConfig
    } else {
      throw new Error(`Could not find component in ${figmaUrl}`)
    }
  }

  if (allFigmaOptionsDefined) {
    figmaToCodeConfig.figmaFileId = props.cliArgs.figmaFileId
    figmaToCodeConfig.figmaPageName = props.cliArgs.figmaPageName
    figmaToCodeConfig.filterRootFigmaNodes = ({ figmaNode }) =>
      figmaNode.id === props.cliArgs.figmaNodeId.replace('%3A', ':')

    return figmaToCodeConfig
  }

  if (props.cliArgs.figmaNodeId) {
    figmaToCodeConfig.filterRootFigmaNodes = ({ figmaNode }) => {
      return figmaNode.id === props.cliArgs.figmaNodeId.replace('%3A', ':')
    }

    return figmaToCodeConfig
  }

  if (props.cliArgs.enquire) {
    const enquireResult = await enquireOptions({
      defaultFigmaFileId: figmaToCodeConfig.figmaFileId,
      defaultFigmaPageName: figmaToCodeConfig.figmaPageName,
    })

    figmaToCodeConfig.figmaFileId = enquireResult.figmaFileId
    figmaToCodeConfig.figmaPageName = enquireResult.figmaPageName
    figmaToCodeConfig.filterRootFigmaNodes = ({ figmaNode }) =>
      figmaNode.id === enquireResult.figmaNodeId.replace('%3A', ':')
    figmaToCodeConfig.overwrite = true

    return figmaToCodeConfig
  }

  return figmaToCodeConfig
}
