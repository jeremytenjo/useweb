import gitChangedFiles from 'git-changed-files'

import buildSubPackages from '../../../devtools/compilePackages/utils/buildSubPackages/buildSubPackages.js'

export default async function buildUiPackage() {
  const { unCommittedFiles } = await gitChangedFiles()
  console.log('changed files', unCommittedFiles)
  // TODO - only build changed packages

  await buildSubPackages({
    rootPackageName: '@useweb/ui',
    subPackageNameHook: ({ packageName }) => {
      let newPackageName = packageName

      if (packageName === 'useFirebase') {
        newPackageName = '/'
      }

      return newPackageName
    },
  })
}
