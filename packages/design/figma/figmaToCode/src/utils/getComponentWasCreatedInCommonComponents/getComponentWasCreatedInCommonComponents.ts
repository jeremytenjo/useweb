import path from 'path'

import { type GlobalDataProps } from '../..'
import doesFolderOrFileExist from '../doesFolderOrFileExist.js'

export type GetComponentWasCreatedInCommonComponentsProps = {
  componentName: string
  globalData: GlobalDataProps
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
