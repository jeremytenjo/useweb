import path from 'path'

import buildSubPackages from '../../../../../devtools/compilePackages/utils/buildSubPackages/buildSubPackages.js'
import addTextTopFile from '../../../../../devtools/compiler/src/utils/addTextTopFile.js'

export default async function buildServices() {
  await buildSubPackages({
    rootPackageName: '@useweb/google-identity-service',
  })

  const filePath = path.join(
    process.cwd(),
    'build',
    'requestGoogleAccountAccessToken',
    'index.d.ts',
  )

  await addTextTopFile({ filePath, string: '/// <reference types="google.accounts" />' })
}
