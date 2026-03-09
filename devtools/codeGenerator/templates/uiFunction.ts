import type {
  SuperCodeGeneratorFilesSchema,
  SuperCodeGeneratorTemplateSchema,
} from '@jeremytenjo/super-code-generator'

import { functionStoryFiles } from './story.js'

const files: SuperCodeGeneratorFilesSchema = [
  // Function
  {
    path: () => {
      return `src/index.tsx`
    },
    template: ({ name, helpers }) => {
      const camelCase = helpers?.changeCase?.camelCase(name)
      const propsName = `${helpers?.changeCase
        ?.pascalCase(name)
        .split(' ')
        .join('')}Props`
      const returnName = `${helpers?.changeCase
        .capitalCase(name)
        .split(' ')
        .join('')}Return`

      return `import assert from '@useweb/assert'
      
export type ${propsName} = {name: string}
    
    export default async function ${camelCase}(props: ${propsName}) {
      assert<${propsName},>({ props, requiredProps: ['name'] })

      const data = []
      
      return { data }
    }
    
    export type ${returnName} = ReturnType<typeof ${camelCase}>
    `
    },
  },

  // Story
  ...functionStoryFiles,
]

const template: SuperCodeGeneratorTemplateSchema = {
  type: '@useweb/ui Function',
  files,
}

export default template
