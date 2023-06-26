//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { InView, type InViewProps } from './component'

const defaultArgs: InViewProps = {
  name: 'InView',
}

export default {
  title: 'Data Display/InView',
  args: defaultArgs,
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args) => {
  return (
    <>
      <InView>InView</InView>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: InViewProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
