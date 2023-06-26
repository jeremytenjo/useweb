//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import MenuItem, { type MenuItemProps } from '../src/index'

const defaultArgs: MenuItemProps = {}

export default {
  title: 'navigation/MenuItem',
  args: defaultArgs,
  component: MenuItem,
}

const Template = (args: MenuItemProps) => {
  return (
    <>
      <MenuItem {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: MenuItemProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
