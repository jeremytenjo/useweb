const path = require('path')

const removeFolder = require('../utils/removeFolder')

module.exports = async function removeBuildFolder({
  onlyRemoveCompiledPackageOutputBuildFolder,
  outputPath,
}) {
  if (onlyRemoveCompiledPackageOutputBuildFolder && outputPath) {
    await removeFolder(outputPath)
    return
  }

  const buildDir = path.join(process.cwd(), 'build')
  await removeFolder(buildDir)
}
