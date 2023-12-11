//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { CircularProgress, type CircularProgressProps } from './component'

const defaultArgs: CircularProgressProps = {
  sx: { width: '100%', mb: 2 },
}

export default {
  title: 'Feedback/Progress/CircularProgress',
  args: defaultArgs,
  component: CircularProgress,
}

const Template = (args) => {
  return (
    <>
      <CircularProgress {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: CircularProgressProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
