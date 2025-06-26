//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { Link, type LinkProps } from './component'

const defaultArgs: LinkProps = {
  href: '#',
  children: 'link',
  newTab: true,
  sx: {
    color: 'red',
  },
}

export default {
  title: 'Navigation/Link',
  args: defaultArgs,
}

const Template = (args) => {
  return (
    <>
      <Link {...args} />
    </>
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
