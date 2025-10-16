//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import PriceDetailsLabel, { type PriceDetailsLabelProps } from '../src/index'

const defaultArgs: PriceDetailsLabelProps = {
  priceDollars: 1000,
  comparisonPriceDollars: 150,
  row: false,
  discountLabel: (
    <span style={{ color: '#ff4444', fontWeight: 'bold' }}>Limited Time!</span>
  ),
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

const discountLabelArgs: PriceDetailsLabelProps = {
  priceDollars: 29.99,
  comparisonPriceDollars: 59.99,
  row: true,
  discountLabel: (
    <span style={{ color: '#ff4444', fontWeight: 'bold' }}>Limited Time!</span>
  ),
}

export const WithDiscountLabel = {
  render: (args) => {
    return <Template {...args} />
  },
  args: discountLabelArgs,
}
