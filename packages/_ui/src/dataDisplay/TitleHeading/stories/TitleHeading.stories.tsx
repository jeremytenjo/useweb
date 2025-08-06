//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import TitleHeading, { type TitleHeadingProps } from '../src/index'

const defaultArgs: TitleHeadingProps = {
  name: 'TitleHeading',
}

export default {
  title: 'dataDisplay/TitleHeading',
  args: defaultArgs,
}

const Template = (args: TitleHeadingProps) => {
  return (
    <>
      <TitleHeading {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: TitleHeadingProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
