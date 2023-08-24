//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Tooltip, { type TooltipProps } from '../src/index'

const defaultArgs: TooltipProps = {
  title: 'This is my title',
  children: <>Hello Tooltip</>,
}

export default {
  title: 'data Display/Tooltip',
  args: defaultArgs,
}

const Template = (args: TooltipProps) => {
  return (
    <>
      <Tooltip {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: TooltipProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
