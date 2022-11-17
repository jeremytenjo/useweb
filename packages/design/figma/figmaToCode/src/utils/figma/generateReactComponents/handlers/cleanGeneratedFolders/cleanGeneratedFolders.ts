import path from 'path'

import removeEmptyFolders from '../../../../fileSystem/removeEmptyFolders/removeEmptyFolders.js'

export type CleanGeneratedFoldersProps = { sourceFolder: string }

export default async function cleanGeneratedFolders(props: CleanGeneratedFoldersProps) {
  // remove emtpy folders
  const fullOutputDir = path.join(process.cwd(), props.sourceFolder)
  await removeEmptyFolders({ source: fullOutputDir })
}
