//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Box from '@mui/material/Box'

import { Button, type ButtonProps } from './component'
import Docs from './Button.docs'

const defaultArgs: ButtonProps = {
  name: 'Button',
  children: <>Button</>,
}

export default {
  title: 'Input/Button',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  return (
    <>
      <Button {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

export const Loading = {
  render: (args) => {
    return (
      <Box
        sx={{
          display: 'grid',
          gap: '20px',
        }}
      >
        <Template
          {...args}
          sx={{
            width: 'fit-content',
          }}
        />
        <Template
          {...args}
          loading
          sx={{
            width: 'fit-content',
          }}
        />
        <Template
          {...args}
          loading
          variant='severe'
          sx={{
            width: 'fit-content',
          }}
        />
        <Template
          {...args}
          loading
          variant='white'
          sx={{
            width: 'fit-content',
          }}
        />
      </Box>
    )
  },
}

// const variantArgs: ButtonProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
