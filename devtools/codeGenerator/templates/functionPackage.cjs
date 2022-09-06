const shell = require('child_process')

const getPackageJsonCommon = require('../utils/getPackageJsonCommon.cjs')
const getReadme = require('../utils/getReadme.cjs')
const getNpmrc = require('../utils/getNpmrc.cjs')

const method = require('./function.cjs')
const story = require('./story.cjs')

const onCreate = ({ outputPath }) => {
  shell.exec(`cd ${outputPath} && npm i`)
}

const template = {
  type: 'Function Package',
  hooks: {
    onCreate,
  },
  files: [
    ...method.files,
    ...story.functionStoryFiles,
    {
      path: () => 'package.json',
      template: ({ name, helpers: { changeCase } }) => {
        const packageJsonCommon = getPackageJsonCommon({
          addMuiPeerDeps: false,
          addFunctionPeerDeps: true,
        })

        return `{
      "name": "@useweb/${changeCase.lowerCase(name)}",
      ${packageJsonCommon}
    }`
      },
    },
    getReadme(),
    getNpmrc(),
  ],
}

module.exports = {
  template,
}
