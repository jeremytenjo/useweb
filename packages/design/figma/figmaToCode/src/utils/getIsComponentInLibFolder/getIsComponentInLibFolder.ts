import path from 'path'

import glob from '../../../../../../../devtools/utils/glob.js'
import type { GlobalDataProps } from '../../generateCodeFromFigma/generateCodeFromFigma.js'
export type GetIsComponentInLibFolderProps = { globalData: GlobalDataProps; name: string }

export default async function getIsComponentInLibFolder(
  props: GetIsComponentInLibFolderProps,
) {
  const libOutputFolder = path.join(
    process.cwd(),
    props.globalData.userOptions.outputComponentsDir,
  )
  const pattern = `${libOutputFolder}/**/*.tsx`
  const libComponents = (await glob({ pattern })) || []
  let libComponentPath = ''

  libComponents.map((lb) => {
    const parentname = getTopLevelComponentName({
      fullPath: lb,
      outputComponentsDir: props.globalData.userOptions.outputComponentsDir,
    })

    if (parentname.topLevelComponentName === props.name) {
      libComponentPath = lb
    }
  })

  const isComponentInLibFolder = Boolean(libComponentPath)
  const libComponentName = libComponentPath
    ?.split(props.globalData.userOptions.outputComponentsDir)?.[1]
    ?.split('/')?.[1]

  return { isComponentInLibFolder, libComponentPath, libComponentName }
}

export type GetIsComponentInLibFolderReturn = ReturnType<typeof getIsComponentInLibFolder>

const getTopLevelComponentName = ({ fullPath = '', outputComponentsDir = '' }) => {
  const topLevelComponentName = fullPath
    .split(`${outputComponentsDir}/`)?.[1]
    ?.split('/')[0]

  return { topLevelComponentName }
}
