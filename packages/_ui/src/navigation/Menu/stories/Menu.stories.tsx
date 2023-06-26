//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Menu, { type MenuProps } from '../src/index'

const defaultArgs: MenuProps = {
  open: true,
}

export default {
  title: 'navigation/Menu',
  args: defaultArgs,
  component: Menu,
}

const Template = (args: MenuProps) => {
  return (
    <>
      <Menu {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: MenuProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
