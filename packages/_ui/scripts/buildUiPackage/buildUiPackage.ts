import { execSync } from 'child_process'

// https://github.com/enquirer/enquirer
import enquirer from 'enquirer'
import gitChangedFiles from 'git-changed-files'

import buildSubPackages from '../../../devtools/compilePackages/utils/buildSubPackages/buildSubPackages.js'
import getUsewebUiComponents from '../../utils/getUsewebUiComponents/getUsewebUiComponents.js'
import getUiComponentNameFromPath from '../../utils/getUiComponentNameFromPath/getUiComponentNameFromPath.js'
import log from '../../../../devtools/utils/log.js'

const { MultiSelect } = enquirer as any

function getChangedFiles() {
  const command = 'git ls-files --modified --others --exclude-standard'

  try {
    const output = execSync(command).toString()
    const changedFiles = output.split('\n').filter((file) => file.trim() !== '')
    return changedFiles
  } catch (error) {
    throw new Error('Failed to get changed files', {
      cause: {
        publicErrorMessage: 'Failed to get changed files',
        error,
        command,
      },
    })
  }
}

export default async function buildUiPackage() {
  const unCommittedFiles = getChangedFiles()

  let packagesToUpdate: string[] = unCommittedFiles
    .filter((file: string) => {
      return file.includes('src/') && !file.includes('stories/')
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
