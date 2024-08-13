import glob from '../../../../devtools/utils/glob.js'

export default async function getUsewebUiComponents() {
  const usewebUiComponents = await glob({
    pattern: 'src/**/index.tsx',
  }).then((files) => {
    return files.map((file) => {
      const fileSplit = file.split('src/')[1].split('/')
      const fileLast = fileSplit[fileSplit.length - 2]
      return fileLast
    })
  })

  return { usewebUiComponents }
}

export type GetUsewebUiComponentsReturn = ReturnType<typeof getUsewebUiComponents>
