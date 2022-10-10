//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import UseAsyncUi, { type UseAsyncUiProps } from '../src/index'

import Docs from './UseAsyncUi.docs'

const defaultArgs: UseAsyncUiProps = {
  name: 'UseAsyncUi',
}

export default {
  title: 'Users/jeremytenjo/Dev/useweb/packages/data/UseAsyncUi',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args: UseAsyncUiProps) => {
  return (
    <>
      <UseAsyncUi {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: UseAsyncUiProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
