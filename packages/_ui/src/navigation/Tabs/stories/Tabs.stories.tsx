//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Tabs, { type TabsProps } from '../src/index'

const defaultArgs: TabsProps = {
  name: 'Tabs',
}

export default {
  title: 'navigation/Tabs',
  args: defaultArgs,
}

const Template = (args: TabsProps) => {
  return (
    <>
      <Tabs {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: TabsProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
