//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import AnimatedNumberCounter, { type AnimatedNumberCounterProps } from '../src/index'

const defaultArgs: AnimatedNumberCounterProps = {
  number: 100,
}

export default {
  title: 'dataDisplay/AnimatedNumberCounter',
  args: defaultArgs,
}

const Template = (args: AnimatedNumberCounterProps) => {
  return (
    <>
      <AnimatedNumberCounter {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: AnimatedNumberCounterProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
