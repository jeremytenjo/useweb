const shell = require('child_process')

// templates for the `Super Code Generator` vscode plugin
// https://marketplace.visualstudio.com/items?itemName=tenjojeremy.super-code-generator
const websiteCodeGenTemaplates = require('@useweb/starter-website-code-gen-templates/superCodeGen.schema.cjs')

// changeCase API https://github.com/blakeembrey/change-case#core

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

exports.old = [
  {
    type: 'React Hook',
    hooks: {
      onCreate,
    },
    files: [
      {
        path: () => 'src/index.ts',
        template: ({ name }) => `
        export default function ${name}() {
          const title = '${name}'
          return {
            title
          }
        }
          `,
      },
      {
        path: () => 'package.json',
        template: ({ name, helpers: { changeCase } }) => `{
        "name": "@useweb/${changeCase.paramCase(name)}",
        ${packageJsonCommon}
      }`,
      },
    ],
  },
]

const componentPackage = require('./templates/componentPackage.cjs')
const muiComponentPackage = require('./templates/muiComponent.cjs')
const functions = require('./templates/function.cjs')
const functionPackage = require('./templates/functionPackage.cjs')
const uiComponent = require('./templates/uiComponent.cjs')

module.exports = [
  ...websiteCodeGenTemaplates,
  componentPackage.template,
  functionPackage.template,
  functions.template,
  muiComponentPackage.template,
  uiComponent.template,
]
