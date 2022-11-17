import { type GlobalDataProps } from '../..'
import log from '../../../../../../../devtools/utils/log.js'
import type FigmaNodeProps from '../../data/FigmaNodeProps'

import getAllComponentsInPage from './handlers/getAllComponentsInPage/getAllComponentsInPage.js'
import generateComponents from './handlers/generateComponents/generateComponents.js'

export type GetProjectComponentsProps = {
  figmaNode: FigmaNodeProps
  globalData: GlobalDataProps
}

export default async function generateCommonComponents(props: GetProjectComponentsProps) {
  const successLogMessage = 'Generating project components'
  log.progress(successLogMessage)

  const { allComponentsInFigmaPage } = await getAllComponentsInPage({
    figmaNode: props.figmaNode,
  })

  console.log(allComponentsInFigmaPage)
  process.exit(0)

  await generateComponents({ allComponentsInFigmaPage, globalData: props.globalData })

  log.success(successLogMessage)
  process.exit(0)
}
