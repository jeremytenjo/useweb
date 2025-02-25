import shell from 'child_process'

import type { SuperCodeGeneratorTemplateSchema } from '@jeremytenjo/super-code-generator'

import getPackageJsonCommon from '../utils/getPackageJsonCommon.js'
import getReadme from '../utils/getReadme.js'
import getNpmrc from '../utils/getNpmrc.js'

import method from './function.js'
import { functionStoryFiles } from './story.js'

const onCreate = ({ outputPath }) => {
  shell.exec(`cd ${outputPath} && npm i`)
}

const template: SuperCodeGeneratorTemplateSchema = {
  type: 'Function Package',
  hooks: {
    onCreate,
  },
  files: [
    ...method.files,
    ...functionStoryFiles,
    {
      path: () => {
        return 'package.json'
      },
      template: ({ name, helpers: { changeCase } }) => {
        const packageJsonCommon = getPackageJsonCommon({
          addMuiPeerDeps: false,
          addFunctionPeerDeps: true,
        })

        return `{
      "name": "@useweb/${changeCase.paramCase(name)}",
      ${packageJsonCommon}
    }`
      },
    },
    getReadme(),
    getNpmrc(),
  ],
}

export default template
