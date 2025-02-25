import type {
  SuperCodeGeneratorTemplateSchema,
  SuperCodeGeneratorFilesSchema,
} from '@jeremytenjo/super-code-generator'

import getPackagejson from '../utils/getPackageJsonCommon.js'
import getReadme from '../utils/getReadme.js'

import { componentStoryFiles } from './story.js'

const files: SuperCodeGeneratorFilesSchema = [
  {
    path: () => {
      return `src/index.tsx`
    },
    template: ({ name, helpers }) => {
      const namePascalCase = helpers.changeCase.pascalCase(name)
      const propsName = `${namePascalCase}Props`
      return `import React from 'react'
      import Mui${name}, { type ${propsName} as Mui${propsName} } from '@mui/material/${name}'
      
      export type ${propsName} = Mui${propsName} 
      
      /**
       * [API](https://mui.com/material-ui/api/${name}/)
       * 
       * [Demo](https://mui.com/material-ui/react-${name}/)
       * 
       * @example 
       * <${name} open={open} onClose={close${name}}>Hello</${name}>
       */
      export default function ${name}(props: ${propsName}) {
        return <Mui${name} {...props} />
      }`
    },
  },
  {
    path: () => {
      return `package.json`
    },
    template: ({ name, helpers }) => {
      const nameLowerCase = helpers.changeCase.lowerCase(name)
      return `{
        "name": "@useweb/${nameLowerCase}",
        ${getPackagejson({
          addMuiPeerDeps: true,
          addFunctionPeerDeps: false,
          peerDependencies: [],
        })}
      }
      `
    },
  },
  ...componentStoryFiles,
  getReadme(),
]

const template: SuperCodeGeneratorTemplateSchema = {
  type: 'Mui Component Package',
  files,
}

export default template
