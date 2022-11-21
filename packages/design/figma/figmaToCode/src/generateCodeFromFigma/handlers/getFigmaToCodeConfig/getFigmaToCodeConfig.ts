import path from 'path'

import type FigmaNodeProps from '../../../data/FigmaNodeProps.js'
import { type CommandLineArgsProps } from '../getCommandLineArgs/getCommandLineArgs.js'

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
  const { default: figmaToCodeConfigFunction } = await import(
    path.join(process.cwd(), props.cliArgs.config || 'figma-to-code.config.js')
  )
  const figmaToCodeConfig: FigmaToCodeConfigProps = await figmaToCodeConfigFunction()

  if (props.cliArgs.enquire) {
    console.log('HERE!')
    process.exit(0)
  }

  return figmaToCodeConfig
}
