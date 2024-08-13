// eslint-disable-next-line no-extra-semi
// eslint-disable-next-line @typescript-eslint/no-extra-semi
;(async () => {
  const path = require('path')
  const esbuild = require('esbuild')

  const args = require('./handlers/getCommandLineArgs')()
  const getEntryPoint = require('./handlers/getEntryPoint')
  const generateTypes = require('./handlers/generateTypes')
  const removeBuildFolder = require('./handlers/removeBuildFolder')

  const packageDir = args.packageDir || process.cwd()
  const packageJson = require(
    args.packageJsonPath || path.join(packageDir, 'package.json'),
  )

  const outputBuildFolder = args.dontOutputInBuildFolder ? '' : 'build'
  const payload = { packageJson }
  const { entryPoint, entryPointFile } = await getEntryPoint(packageDir)
  const outputPath = args.outputPath || packageDir
  const format = args.format || 'esm'
  let target = args.target || 'es2022'
  const typesOutputDir = args.typesOutputDir || 'types'
  let outfile = path.join(outputPath, outputBuildFolder, 'index.js')
  const platform = args.node ? 'node' : 'browser'
  let banner = {}
  let outExtension = undefined

  // fixes Dynamic require of "' + x + '" is not supported error and __dirname not defined
  // https://www.sobyte.net/post/2022-08/js-esm/
  if (args.importRequire) {
    banner = {
      js: `import { fileURLToPath } from 'url';
      import { dirname } from 'path';
      import { createRequire } from 'module';
      const require = createRequire(import.meta.url);
      const __filename = fileURLToPath(import.meta.url);
      const __dirname = dirname(__filename);`,
    }
    target = 'es2022'
    outfile = outfile.replace('.js', '.mjs')
    outExtension = {
      '.js': '.mjs',
    }
  }

  if (args.addUseClientDirective) {
    banner = {
      js: `'use client'`,
    }
  }

  await removeBuildFolder({
    outputPath: args.outputPath,
    onlyRemoveCompiledPackageOutputBuildFolder:
      args.onlyRemoveCompiledPackageOutputBuildFolder,
  })

  await generateTypes({
    outputPath,
    entryPointFile,
    packageDir,
    outputBuildFolder,
    typesOutputDir,
    indexDtsDirPathFallback: args.indexDtsDirPathFallback,
    target,
  })

  const buildOptions = {
    entryPoints: [entryPoint],
    outfile,
    platform,
    bundle: true,
    minify: true,
    format,
    target: [target],
    watch: args.watch,
    external: require('./handlers/getExternals')(payload),
    banner,
    outExtension,
  }

  if (args.debug) {
    console.log({ buildOptions })
  }

  // https://esbuild.github.io/api/
  esbuild.build(buildOptions)
})()
