//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Box from '@useweb/ui/Box'

import Form from '../../../Form/src'
import Autocomplete, { type AutocompleteProps } from '../src/index'

type DataSchema = {
  id: string
  title: string
  lastName: string
}

const defaultArgs: AutocompleteProps<DataSchema> = {
  id: 'Autocomplete',
  options: [
    {
      id: '1',
      title: 'Option 1',
      lastName: '1',
    },
    {
      id: '2',
      title: 'Option 2',
      lastName: '2',
    },
  ],
  hitComponent: (p) => {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <p>{p.hit.title}</p>
        <p>{p.hit.lastName}</p>

        <button onClick={p.onClose}>close</button>
      </Box>
    )
  },
  placeholder: 'placeholder',
  getOptionLabel: (p) => {
    return p.option.title
  },
}

export default {
  title: 'Input/Forms/fields/Autocomplete',
  component: Autocomplete,
  args: defaultArgs,
}

const Template = (args: AutocompleteProps<DataSchema>) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <Form
      onSubmit={onSubmit}
      defaultValues={{
        title: '242342343',
      }}
    >
      <Autocomplete<DataSchema> {...args} />
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// export const Variant = {
//  ...Default,
//  args: {
// name: 'dasfasdf'
// } satisfies AutocompleteProps<any>,

// }
// export const Variant = {
//  ...Default,
//  args: {
// name: 'dasfasdf'
// } satisfies AutocompleteProps<any>,

// }
