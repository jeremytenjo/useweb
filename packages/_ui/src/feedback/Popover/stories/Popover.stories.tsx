//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Popover, { type PopoverProps } from '../src/index'

const defaultArgs: PopoverProps = {
  children: 'content',
  trigger: <>asdf</>,
}

export default {
  title: 'feedback/Popover',
  args: defaultArgs,
}

const Template = (args: PopoverProps) => {
  return (
    <>
      <Popover {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: PopoverProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
