//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Heading, { type HeadingProps } from '../src/index'

const defaultArgs: HeadingProps = {
  title: 'Title',
}

export default {
  title: 'dataDisplay/Heading',
  args: defaultArgs,
}

const Template = (args: HeadingProps) => {
  return (
    <>
      <Heading {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: HeadingProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
