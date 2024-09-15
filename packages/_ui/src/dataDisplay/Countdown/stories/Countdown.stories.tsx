//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Countdown, { type CountdownProps } from '../src/index'

const defaultArgs: CountdownProps = {
  name: 'Countdown',
}

export default {
  title: 'dataDisplay/Countdown',
  args: defaultArgs,
}

const Template = (args: CountdownProps) => {
  return (
    <>
      <Countdown {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: CountdownProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
