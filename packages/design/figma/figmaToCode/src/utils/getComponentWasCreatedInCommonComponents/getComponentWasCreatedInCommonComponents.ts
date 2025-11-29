import path from 'path'

import type { GlobalDataProps } from '../../generateCodeFromFigma/generateCodeFromFigma.js'
import doesFolderOrFileExist from '../fileSystem/doesFolderOrFileExist.js'

export type GetComponentWasCreatedInCommonComponentsProps = {
  globalData: GlobalDataProps
  componentName: string
}

export default function getComponentWasCreatedInCommonComponents(
  props: GetComponentWasCreatedInCommonComponentsProps,
) {
  const componentWasCreatedInCommonComponents = doesFolderOrFileExist(
    path.join(
      process.cwd(),
      props.globalData.userOptions.outputComponentsDir,
      props.componentName,
      `${props.componentName}.tsx`,
    ),
  )

  return { componentWasCreatedInCommonComponents }
}
