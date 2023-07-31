//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'

import Menu, { type MenuProps } from '../src/index'

const defaultArgs: MenuProps = {
  id: 'basic-menu',
  triggerComponent: (
    <Button name='open' sx={{ width: 'fit-content' }}>
      Open menu
    </Button>
  ),
  onClose: () => null,
  open: true,
  items: [
    <div key={Math.random()}>Profile</div>,
    <div key={Math.random()}>My account</div>,
    <div key={Math.random()}>Logout</div>,
  ],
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
