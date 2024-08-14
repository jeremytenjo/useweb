const story = require('./story.cjs')

const files = [
  // Component
  {
    path: () => {
      return `src/index.tsx`
    },
    template: ({ name, helpers }) => {
      const namePascalCase = helpers.changeCase.pascalCase(name)

      return `'import React from 'react'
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
  ...story.componentStoryFiles,
]

const template = {
  type: 'UI Component',
  files,
}

module.exports = {
  files,
  template,
}
