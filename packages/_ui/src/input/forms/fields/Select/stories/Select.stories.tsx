//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@mui/material/Button'

import Form from '../../../Form/src'

import { Select, type SelectProps } from './component'
import Docs from './Select.docs'

const defaultArgs: SelectProps = {
  name: 'season',
  label: 'Season',
  options: [
    {
      label: 'season 1',
      value: 1,
    },
    {
      label: 'season 2',
      value: 2,
    },
    {
      label: 'season 3',
      value: 3,
    },
  ],
}

export default {
  title: 'Input/forms/fields/Select',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <>
      <Form
        onSubmit={onSubmit}
        defaultValues={{
          season: 2,
        }}
        sx={{ display: 'grid', gap: 2 }}
      >
        <Select {...args} />
        <Button type='submit'>Submit</Button>
      </Form>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: SelectProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }

export const Disabled = {
  ...Default,
  args: {
    disabled: true,
  },
}
