import { type GlobalDataProps } from '../..'
import log from '../../../../../../../devtools/utils/log.js'
import type FigmaNodeProps from '../../data/FigmaNodeProps'

import getAllComponentsInPage from './handlers/getAllComponentsInPage/getAllComponentsInPage.js'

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

  console.log(allComponentsInFigmaPage.length)

  log.success(successLogMessage)
  process.exit(0)
}
