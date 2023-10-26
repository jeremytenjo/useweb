// import gitChangedFiles from 'git-changed-files'

import buildSubPackages from '../../../devtools/compilePackages/utils/buildSubPackages/buildSubPackages.js'

export default async function buildUiPackage() {
  // const { unCommittedFiles } = await gitChangedFiles()
  // const packagesToUpdate = unCommittedFiles.filter((file) => {
  //   return file.includes('index.tsx')
  // })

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
