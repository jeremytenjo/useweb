//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import LinkTab, { type LinkTabProps } from '../src/index'

const defaultArgs: LinkTabProps = {
  name: 'LinkTab',
}

export default {
  title: 'navigation/LinkTab',
  args: defaultArgs,
}

const Template = (args: LinkTabProps) => {
  return (
    <>
      <LinkTab {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: LinkTabProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
