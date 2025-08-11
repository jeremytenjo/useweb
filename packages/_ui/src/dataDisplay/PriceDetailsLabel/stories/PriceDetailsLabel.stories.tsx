//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import PriceDetailsLabel, { type PriceDetailsLabelProps } from '../src/index'

const defaultArgs: PriceDetailsLabelProps = {
  priceDollars: 100,
  comparisonPriceDollars: 150,
  row: false,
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

const rowArgs: PriceDetailsLabelProps = {
  priceDollars: 49.99,
  comparisonPriceDollars: 74.99,
  row: true,
}

export const Row = {
  render: (args) => {
    return <Template {...args} />
  },
  args: rowArgs,
}
