//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Breadcrumbs, { type BreadcrumbsProps } from '../src/index'

const defaultArgs: BreadcrumbsProps = {
  name: 'Breadcrumbs',
}

export default {
  title: 'navigation/Breadcrumbs',
  args: defaultArgs,
}

const Template = (args: BreadcrumbsProps) => {
  return (
    <>
      <Breadcrumbs {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: BreadcrumbsProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
