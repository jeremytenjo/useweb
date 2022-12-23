import path from 'path'

import removeEmptyFolders from '../../../../devtools/utils/files/removeEmptyFolders/removeEmptyFolders.js'
import log from '../../../../devtools/utils/log.js'

export default async function removeEmptyFoldersInSrc() {
  log.progress('Removing empty folders')

  const srcPath = path.join(process.cwd(), 'packages')

  await removeEmptyFolders({
    folderPath: srcPath,
  })

  log.success('Removed empty folders')
}
