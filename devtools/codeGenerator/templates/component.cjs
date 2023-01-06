const files = [
  {
    path: () => `src/index.tsx`,
    template: ({ name, helpers }) => {
      const namePascalCase = helpers.changeCase.pascalCase(name)
      const propsName = `${namePascalCase}Props`
      return `'use client'
    import React from 'react'       
    import Box from '@mui/material/Box'

    export type ${propsName} = { name: string }
  
    export default function ${namePascalCase}(props: ${propsName}) {
      return (
        <Wrapper>
          {props.name}
        </Wrapper>
      );
    }

    const Wrapper = ({ children }) => {
      return <Box data-id='${name}' sx={{}}>{children}</Box>
    }
      `
    },
  },
]

const template = {
  type: 'Component',
  files,
}

module.exports = {
  files,
  template,
}
