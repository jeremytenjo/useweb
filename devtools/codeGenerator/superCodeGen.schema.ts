import shell from 'child_process'

const packageJsonCommon = `
  "version": "0.0.0",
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
  },
  "peerDependencies": {
    "react": "^18.0.0"
  },
  "devDependencies": {
    "@useweb/compiler": "latest"
  }`

const onCreate = ({ outputPath }) => {
  shell.exec(`cd ${outputPath} && npm i`)
}

export const old = [
  {
    type: 'React Hook',
    hooks: {
      onCreate,
    },
    files: [
      {
        path: () => {
          return 'src/index.ts'
        },
        template: ({ name }) => {
          return `
        export default function ${name}() {
          const title = '${name}'
          return {
            title
          }
        }
          `
        },
      },
      {
        path: () => {
          return 'package.json'
        },
        template: ({ name, helpers: { changeCase } }) => {
          return `{
        "name": "@useweb/${changeCase.paramCase(name)}",
        ${packageJsonCommon}
      }`
        },
      },
    ],
  },
]

import uiComponent from './templates/uiComponent.js'
import uiFunction from './templates/uiFunction.js'
import muiComponentPackage from './templates/muiComponent.js'
import componentPackage from './templates/componentPackage.js'
import functionPackage from './templates/functionPackage.js'
import functions from './templates/function.js'

export default [
  uiComponent,
  uiFunction,
  componentPackage,
  functionPackage,
  functions,
  muiComponentPackage,
]
