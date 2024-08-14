// https://github.com/enquirer/enquirer
import enquirer from 'enquirer'
import gitChangedFiles from 'git-changed-files'

import buildSubPackages from '../../../devtools/compilePackages/utils/buildSubPackages/buildSubPackages.js'
import getUsewebUiComponents from '../../utils/getUsewebUiComponents/getUsewebUiComponents.js'
import getUiComponentNameFromPath from '../../utils/getUiComponentNameFromPath/getUiComponentNameFromPath.js'
import log from '../../../../devtools/utils/log.js'

const { MultiSelect } = enquirer as any

export default async function buildUiPackage() {
  // Does not track new files (untracked files)
  const { unCommittedFiles } = await gitChangedFiles()

  let packagesToUpdate: string[] = unCommittedFiles
    .filter((file: string) => {
      return file.includes('src/') && !file.includes('stories/')
    })
    .map((uncommitedFile: string) => {
      return getUiComponentNameFromPath({ filePath: uncommitedFile }).name
    })

  const { usewebUiComponents } = await getUsewebUiComponents()

  if (!packagesToUpdate.length) {
    // ask user to select packages to update
    const prompt = new MultiSelect({
      name: 'selectedComponentsToUpdate',
      message: 'Which Components do you want to build?',
      choices: usewebUiComponents,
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
