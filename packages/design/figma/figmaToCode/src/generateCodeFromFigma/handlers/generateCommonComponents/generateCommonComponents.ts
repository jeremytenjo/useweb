import type { GlobalDataProps } from '../../generateCodeFromFigma.js'
import log from '../../../../../../../../devtools/utils/log.js'

import generateComponents from './handlers/generateComponents/generateComponents.js'

export type GetProjectComponentsProps = {
  globalData: GlobalDataProps
}

export default async function generateCommonComponents(props: GetProjectComponentsProps) {
  if (!props.globalData.allComponentsInFigmaPage.length) {
    console.log(`No common components found`)
    return {
      noComponentsFound: true,
    }
  }

  const successLogMessage = 'Generating common components'
  log.progress(successLogMessage)

  await generateComponents({
    allComponentsInFigmaPage: props.globalData.allComponentsInFigmaPage,
    globalData: props.globalData,
  })

  log.success(successLogMessage)
}
