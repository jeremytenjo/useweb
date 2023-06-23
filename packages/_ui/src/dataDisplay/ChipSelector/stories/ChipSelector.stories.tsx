//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Form from '@useweb/ui/Form'

import { ChipSelector, type ChipSelectorProps } from './component'
import Docs from './ChipSelector.docs'

const defaultArgs: ChipSelectorProps = {
  name: 'cate',
  placeholder: 'categories',
  options: [
    {
      label: '1111',
      value: '1',
    },
    {
      label: '2222',
      value: '2',
    },
    {
      label: '33333',
      value: '3',
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
    {
      label: Math.random().toString(),
      value: Math.random().toString(),
    },
  ],
}

export default {
  title: 'Input/Forms/fields/ChipSelector',
  args: defaultArgs,
  component: ChipSelector,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  return (
    <Form onSubmit={(vals) => console.log('vals', vals)}>
      <ChipSelector {...args} />
      <br />
      <button type='submit'>submit</button>
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

export const Label = {
  ...Default,
  args: {
    label: 'label',
  },
}
export const Disabled = {
  ...Default,
  args: {
    disabled: true,
  },
}

export const WithDefaultValues = {
  render: (args) => {
    return (
      <Form
        onSubmit={(vals) => console.log('vals', vals)}
        defaultValues={{
          [args.name]: ['1', '2'],
        }}
      >
        <ChipSelector {...args} />
        <br />
        <button type='submit'>submit</button>
      </Form>
    )
  },
}
