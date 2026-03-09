import shell from 'child_process'

import type { SuperCodeGeneratorTemplateSchema } from '@jeremytenjo/super-code-generator'

import getNpmrc from '../utils/getNpmrc.js'
import getPackageJsonCommon from '../utils/getPackageJsonCommon.js'
import getReadme from '../utils/getReadme.js'

import component from './component.js'
import { componentStoryFiles } from './story.js'

const onCreate = ({ outputPath }) => {
  shell.exec(`cd ${outputPath} && npm i`)
}

const template: SuperCodeGeneratorTemplateSchema = {
  type: 'Component Package',
  hooks: {
    onCreate,
  },
  files: [
    ...component.files,
    ...componentStoryFiles,
    {
      path: () => {
        return 'package.json'
      },
      template: ({ name, helpers: { changeCase } }) => {
        const packageJsonCommon = getPackageJsonCommon({
          addMuiPeerDeps: true,
          addFunctionPeerDeps: false,
          peerDependencies: [],
        })

        return `{
      "name": "@useweb/${changeCase.lowerCase(name)}",
      ${packageJsonCommon}
    }`
      },
    },
    {
      path: () => {
        return '.npmrc'
      },
      template: () => {
        return `legacy-peer-deps = true
engine-strict = true
save-exact = true
fund=false
audit=false`
      },
    },
    getReadme(),
    getNpmrc(),
  ],
}

export default template
