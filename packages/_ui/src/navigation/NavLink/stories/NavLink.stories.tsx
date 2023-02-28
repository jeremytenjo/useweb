//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { NavLink, type NavLinkProps } from './component'

const defaultArgs: NavLinkProps = {
  href: '#',
}

export default {
  title: 'Navigation/NavLink',
  args: defaultArgs,
}

const Template = (args) => {
  return (
    <>
      <NavLink {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: NavLinkProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
