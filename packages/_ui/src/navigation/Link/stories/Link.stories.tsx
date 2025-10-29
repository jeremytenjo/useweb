//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { Link, type LinkProps } from './component'
import Box from '@useweb/ui/Box'

const defaultArgs: LinkProps = {
  href: '#',
  children: 'link',
  newTab: true,
  sx: {
    color: 'blue',
  },
}

export default {
  title: 'Navigation/Link',
  args: defaultArgs,
}

const Template = (args) => {
  return (
    <Box
      sx={{
        display: 'grid',
        gap: 2,
      }}
    >
      <Link {...args} />
    </Box>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: LinkProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
