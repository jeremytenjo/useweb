import gitChangedFiles from 'git-changed-files'

import buildSubPackages from '../../../devtools/compilePackages/utils/buildSubPackages/buildSubPackages.js'
import getUsewebUiComponents from '../../utils/getUsewebUiComponents/getUsewebUiComponents.js'

export default async function buildUiPackage() {
  const { unCommittedFiles } = await gitChangedFiles()

  const packagesToUpdate = unCommittedFiles.filter((file) => {
    return file.includes('src/')
  })

  const { usewebUiComponents } = await getUsewebUiComponents()

  console.log(packagesToUpdate)
  console.log(usewebUiComponents)

  process.exit(0)

  await buildSubPackages({
    rootPackageName: '@useweb/ui',
    // filterFn: ({ packages }) => {
    //   return packages.filter((pkg) => {
    //     return packagesToUpdate.includes(`src/${pkg.split('src/')[1]}src/index.tsx`)
    //   })
    // },
    subPackageNameHook: ({ packageName }) => {
      let newPackageName = packageName

      if (packageName === 'useFirebase') {
        newPackageName = '/'
      }

      return newPackageName
    },
  })
}
