const path = require('path')

const runCLI = require('../utils/runCLI')

const ensureDtsFile = require('./ensureDtsFile')

module.exports = async function generateTypes({
  outputPath,
  entryPointFile,
  packageDir,
  outputBuildFolder,
  typesOutputDir,
  indexDtsDirPathFallback,
  target,
}) {
  if (entryPointFile !== 'index.ts' && entryPointFile !== 'index.tsx') return null

  const packageSrcDir = path.join(packageDir, 'src')
  const typesOutputPath = path.join(outputPath, outputBuildFolder, typesOutputDir)

  // https://www.typescriptlang.org/tsconfig#include
  const include = path.join(packageSrcDir, 'index.*')

  // https://www.typescriptlang.org/docs/handbook/compiler-options.html
  const tscArgs = {
    esModuleInterop: true,
    isolatedModules: true,
    jsx: 'react',
    lib: [target, 'dom'],
    target,
    noImplicitAny: false,
    noImplicitReturns: false,
    allowJs: true,
    noImplicitThis: true,
    noUnusedLocals: true,
    moduleResolution: 'node',
    noUnusedParameters: true,
    noUncheckedIndexedAccess: true,
    skipLibCheck: true,
    types: ['node'],
    declaration: true,
    declarationDir: typesOutputPath,
    emitDeclarationOnly: true,
    noEmit: false,
  }

  await runCLI(`tsc ${include}`, tscArgs)
  await ensureDtsFile({ typesOutputPath, indexDtsDirPathFallback })
}
