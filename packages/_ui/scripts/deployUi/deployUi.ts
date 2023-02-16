import { modifyJsonFile } from 'modify-json-file'

import shell from '../../../node/shell/shell.js'
import deployUiTheme from '../../../_uiTheme/scripts/deployUiTheme/deployUiTheme.js'
import sleep from '../../../utils/misc/sleep/sleep.js'
import log from '../../../../devtools/utils/log.js'
import pkgJson from '../../package.json' assert { type: 'json' }

export default async function deployUi() {
  const { newPackageVersion } = await deployUiTheme({ bumpMinorVersion: true })
  log.success('Deployed Ui Theme')

  await modifyJsonFile(`${process.cwd()}/package.json`, {
    peerDependencies: {
      ...pkgJson.peerDependencies,
      '@useweb/ui-theme': newPackageVersion,
    },
  })

  await sleep({ ms: 5000 })
  shell(`npm run build && cd build && npm publish --access public`)
  log.success('Deployed Ui')
}
