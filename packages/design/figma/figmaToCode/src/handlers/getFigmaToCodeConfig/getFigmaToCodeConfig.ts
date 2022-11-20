import path from 'path'

import type FigmaNodeProps from '../../data/FigmaNodeProps.js'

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

export default async function getFigmaToCodeConfig(): Promise<any> {
  const { default: figmaToCodeConfigFunction } = await import(
    path.join(process.cwd(), 'figma-to-code.config.ts')
  )
  const figmaToCodeConfig = await figmaToCodeConfigFunction()

  return figmaToCodeConfig
}
