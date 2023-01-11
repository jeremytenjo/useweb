const packageJson = require('../../../package.json')
const compilerPackageJson = require('../../../packages/devtools/compiler/package.json')

module.exports = function getPackageJsonCommon({
  peerDependencies = [],
  addMuiPeerDeps,
  addFunctionPeerDeps,
}) {
  let peerDeps = peerDependencies

  if (addMuiPeerDeps) {
    peerDeps = [...peerDeps, ...muiPeerDeps]
  }

  if (addFunctionPeerDeps) {
    peerDeps = [...peerDeps, ...functionPackagePeerDeps]
  }

  const devDependenciesString = getDevDependencies({ peerDependencies: peerDeps })
  const peerDependenciesString = peerDeps.join(',\n')

  return `
  "version": "1.0.0",
  "main": "./build/index.js",
  "author": "Jeremy Tenjo",
  "types": "./build/types/index.d.ts",
  "files": [
    "build"
  ],
  "scripts": {
    "build": "node ./node_modules/@useweb/compiler/build",
    "build:watch": "node ./node_modules/@useweb/compiler/build --watch",
    "deploy": "npm run build && npm publish --access public"
    "deploy:major": "npm run build && npm version major && npm publish --access public",
    "deploy:minor": "npm run build && npm version minor && npm publish --access public",
    "deploy:patch": "npm run build && npm version patch && npm publish --access public"
  },
  "peerDependencies": {
    ${peerDependenciesString}
  },
  "devDependencies": {
    "@useweb/compiler": "${compilerPackageJson.version}",
    ${devDependenciesString}
  }`
}

const getDevDependencies = ({ peerDependencies }) => {
  const devDependencies = peerDependencies.filter(
    (pd) => !pd.includes('"react"') || !pd.includes('"react-dom"'),
  )
  const devDependenciesString = devDependencies.join(',\n')

  return devDependenciesString
}

const muiPeerDeps = [
  `"react": "${packageJson.dependencies['react']}"`,
  `"react-dom": "${packageJson.dependencies['react-dom']}"`,
  `"@mui/material": "${packageJson.dependencies['@mui/material']}"`,
  `"@emotion/react": "${packageJson.dependencies['@emotion/react']}"`,
  `"@emotion/styled": "${packageJson.dependencies['@emotion/styled']}"`,
]

const functionPackagePeerDeps = [
  `"ts-toolbelt": "${packageJson.devDependencies['ts-toolbelt']}"`,
  `"@useweb/use-async": "${packageJson.devDependencies['@useweb/use-async']}"`,
  `"@useweb/async-tester": "${packageJson.devDependencies['@useweb/async-tester']}"`,
]
