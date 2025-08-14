import type {
  SuperCodeGeneratorTemplateSchema,
  SuperCodeGeneratorFilesSchema,
} from '@jeremytenjo/super-code-generator'

import { componentStoryFiles } from './story.js'

const files: SuperCodeGeneratorFilesSchema = [
  // Component
  {
    path: () => {
      return `src/index.tsx`
    },
    template: ({ name, helpers }) => {
      const namePascalCase = helpers.changeCase.pascalCase(name)

      return `import React from 'react'
import Box, { type BoxProps } from '@useweb/ui/Box'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type ${namePascalCase}Props = {
  sx?: BoxProps['sx']
}

/**
 * @example
 * <${namePascalCase} />
 */
export default function ${namePascalCase}(defaultProps: ${namePascalCase}Props) {
  const { props, themeStyleOverrides } = useComponentUiTheme<${namePascalCase}Props>({
    defaultProps,
    componentName: '${namePascalCase}',
  })

  return (
    <Box
      data-id='${namePascalCase}'
      sx={{
        ...themeStyleOverrides,
        ...((props.sx as any) || {}),
      }}
    >
     ${namePascalCase}
    </Box>
  )
}
      `
    },
  },

  // Story
  ...componentStoryFiles,
]

const template: SuperCodeGeneratorTemplateSchema = {
  type: '@useweb/ui Component',
  files,
}

export default template
