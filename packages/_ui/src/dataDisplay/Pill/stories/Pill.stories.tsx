//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Pill, { type PillProps } from '../src/index'

const defaultArgs: PillProps = {
  label: 'Countries',
  selected: false,
}

export default {
  title: 'Input/Forms/fields/Pill',
  component: Pill,
  args: defaultArgs,
}

const Template = (args) => {
  return <Pill {...args} name='title' />
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
