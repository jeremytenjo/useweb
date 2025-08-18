//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import FullLogoLink, { type FullLogoLinkProps } from '../src/index'

const defaultArgs: FullLogoLinkProps = {
  name: 'FullLogoLink',
}

export default {
  title: 'navigation/FullLogoLink',
  args: defaultArgs,
}

const Template = (args: FullLogoLinkProps) => {
  return (
    <>
      <FullLogoLink {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: FullLogoLinkProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
