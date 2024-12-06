//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import LinkTabs, { type LinkTabsProps } from '../src/index'

const defaultArgs: LinkTabsProps = {
  links: [{ label: 'Home' }, { label: 'About' }, { label: 'Contact' }],
}

export default {
  title: 'navigation/LinkTabs',
  args: defaultArgs,
}

const Template = (args: LinkTabsProps) => {
  return (
    <>
      <LinkTabs {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: LinkTabsProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
