import { type GlobalDataProps } from '../../generateCodeFromFigma.js'
import log from '../../../../../../../../devtools/utils/log.js'
import type FigmaNodeProps from '../../../data/FigmaNodeProps'

import generateComponents from './handlers/generateComponents/generateComponents.js'

export type GetProjectComponentsProps = {
  figmaNode: FigmaNodeProps
  globalData: GlobalDataProps
}

export default async function generateCommonComponents(props: GetProjectComponentsProps) {
  const successLogMessage = 'Generating components'
  log.progress(successLogMessage)

  await generateComponents({
    allComponentsInFigmaPage: props.globalData.allComponentsInFigmaPage,
    globalData: props.globalData,
  })

  log.success(successLogMessage)
}
