//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import PriceDetailsLabel, { type PriceDetailsLabelProps } from '../src/index'

const defaultArgs: PriceDetailsLabelProps = {
  name: 'PriceDetailsLabel',
}

export default {
  title: 'dataDisplay/PriceDetailsLabel',
  args: defaultArgs,
}

const Template = (args: PriceDetailsLabelProps) => {
  return (
    <>
      <PriceDetailsLabel {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: PriceDetailsLabelProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
