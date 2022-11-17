import path from 'path'

import { type GlobalDataProps } from '../..'
import type FigmaNodeProps from '../../data/FigmaNodeProps'
import doesFolderOrFileExist from '../doesFolderOrFileExist.js'

export type GetComponentWasCreatedInCommonComponentsProps = {
  globalData: GlobalDataProps
  componentName: string
  componentType: FigmaNodeProps['type']
}

export default function getComponentWasCreatedInCommonComponents(
  props: GetComponentWasCreatedInCommonComponentsProps,
) {
  const componentWasCreatedInCommonComponents =
    doesFolderOrFileExist(
      path.join(
        process.cwd(),
        props.globalData.userOptions.outputComponentsDir,
        props.componentName,
        `${props.componentName}.tsx`,
      ),
    ) &&
    (props.componentType === 'COMPONENT' || props.componentType === 'INSTANCE')

  return { componentWasCreatedInCommonComponents }
}
