//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../input/forms/Form/src'

import { ChipSelector, type ChipSelectorProps } from './component'
import Docs from './ChipSelector.docs'

const defaultArgs: ChipSelectorProps = {
  name: 'cate',
  placeholder: 'categories',
  options: [
    {
      label: 'asdf',
      value: '0',
    },
  ],
}

export default {
  title: 'Input/ChipSelector',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  return (
    <Form onSubmit={() => null}>
      <ChipSelector {...args} />
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: ChipSelectorProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
