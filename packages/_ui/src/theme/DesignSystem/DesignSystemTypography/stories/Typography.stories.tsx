//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { Typography, type TypographyProps } from './component'
import * as Typo from './typography'

const defaultArgs: TypographyProps = {
  variantNames: Typo.variantNames,
}

export default {
  title: 'Theme/Design System/Typography',
  args: defaultArgs,
  component: Typography,
}

const Template = (args) => {
  return (
    <>
      <Typography {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: TypographyProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
