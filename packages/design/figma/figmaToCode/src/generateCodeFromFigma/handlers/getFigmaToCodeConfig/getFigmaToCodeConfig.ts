import path from 'path'

import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'
import { type CommandLineArgsProps } from '../getCommandLineArgs/getCommandLineArgs.js'

import enquireOptions from './handlers/enquireOptions/enquireOptions.js'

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
