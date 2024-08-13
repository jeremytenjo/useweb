/**
 * Get script options eg --watch
 * {@link https://github.com/75lb/command-line-args#readme|Docs}
 */
module.exports = function getCommandLineArgs() {
  const optionDefinitions = [
    { name: 'watch', alias: 'w', type: Boolean },
    { name: 'node', type: Boolean },
    { name: 'format', type: String, options: ['esm', 'cjs'] },
    { name: 'target', type: String },
    { name: 'packageDir', type: String },
    { name: 'packageJsonPath', type: String },
    { name: 'outputPath', type: String },
    { name: 'dontOutputInBuildFolder', type: Boolean },
    { name: 'typesOutputDir', type: String },
    { name: 'indexDtsDirPathFallback', type: String },
    { name: 'importRequire', type: Boolean },
    { name: 'debug', type: Boolean },
    { name: 'addUseClientDirective', type: Boolean },
    { name: 'onlyRemoveCompiledPackageOutputBuildFolder', type: Boolean },
  ]
  const commandLineArgs = require('command-line-args')
  const options = commandLineArgs(optionDefinitions)

  return options
}
