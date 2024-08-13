import glob from '../../../../devtools/utils/glob.js'
import getUiComponentNameFromPath from '../getUiComponentNameFromPath/getUiComponentNameFromPath.js'

export default async function getUsewebUiComponents() {
  const usewebUiComponents = await glob({
    pattern: 'src/**/index.{tsx,ts}',
  }).then((files) => {
    return files.map((file) => {
      return getUiComponentNameFromPath({ filePath: file }).name
    })
  })

  return { usewebUiComponents }
}

export type GetUsewebUiComponentsReturn = ReturnType<typeof getUsewebUiComponents>
