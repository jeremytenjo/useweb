// https://github.com/enquirer/enquirer
import enquirer from 'enquirer'

import buildSubPackages from '../../../devtools/compilePackages/utils/buildSubPackages/buildSubPackages.js'
import getUsewebUiComponents from '../../utils/getUsewebUiComponents/getUsewebUiComponents.js'
import getUiComponentNameFromPath from '../../utils/getUiComponentNameFromPath/getUiComponentNameFromPath.js'
import log from '../../../../devtools/utils/log.js'
import getUncommittedFiles from '../../../git/getUncommittedFiles/getUncommittedFiles.js'

const { MultiSelect } = enquirer as any

export default async function buildUiPackage() {
  const { unCommittedFiles } = getUncommittedFiles()

  let packagesToUpdate: string[] = unCommittedFiles
    .filter((file: string) => {
      return (
        file.includes('src/') && !file.includes('stories/') && !file.includes('tests/')
      )
    })
    .map((uncommitedFile: string) => {
      return getUiComponentNameFromPath({ filePath: uncommitedFile }).name
    })

  const { usewebUiComponents } = await getUsewebUiComponents()

  const usewebUiComponentsSortByAlphabet = usewebUiComponents.sort((a, b) => {
    if (a < b) return -1
    if (a > b) return 1
    return 0
  })
  if (!packagesToUpdate.length) {
    // ask user to select packages to update
    const prompt = new MultiSelect({
      name: 'selectedComponentsToUpdate',
      message: 'Which Components do you want to build?',
      choices: usewebUiComponentsSortByAlphabet,
    })

    const answers = await prompt.run()

    if (!answers.length) return

    packagesToUpdate = answers
  }

  // validate
  const { usewebUiComponents: usewebUiComponents2 } = await getUsewebUiComponents()

  packagesToUpdate.forEach((packageToUpdate: string) => {
    if (!usewebUiComponents2.includes(packageToUpdate)) {
      log.error(`${packageToUpdate} not found in packages/ui`)
    }
  })

  await buildSubPackages({
    rootPackageName: '@useweb/ui',
    onlyRemoveCompiledPackageOutputBuildFolder: true,
    filterFn: ({ packages }) => {
      return packages.filter((pkg) => {
        const pkgName = getUiComponentNameFromPath({ filePath: pkg }).name
        return packagesToUpdate.includes(pkgName)
      })
    },
    subPackageNameHook: ({ packageName }) => {
      let newPackageName = packageName

      if (packageName === 'useFirebase') {
        newPackageName = '/'
      }

      return newPackageName
    },
  })
}
