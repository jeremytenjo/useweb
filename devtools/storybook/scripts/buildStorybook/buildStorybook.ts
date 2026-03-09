import path from 'path'

import chalk from 'chalk'

import removeFolder from '../../../../packages/devtools/compiler/src/utils/removeFolder.js'
import shell from '../../../../packages/node/shell/shell.js'

export default async function buildStorybook() {
  const buildDirRoot = 'devtools/storybook/build'
  const buildDir = path.join(process.cwd(), buildDirRoot)

  await removeFolder(buildDir)
  await shell(`build-storybook -o ./${buildDirRoot} -c ./devtools/storybook --docs`)

  console.clear()
  console.log('')
  console.log(chalk.cyan('Storybook built successfully!'))
}
