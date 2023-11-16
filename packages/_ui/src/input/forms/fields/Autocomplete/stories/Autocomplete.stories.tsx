//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../Form/src'
import Autocomplete, { type AutocompleteProps } from '../src/index'

const defaultArgs: AutocompleteProps<any> = {
  name: 'Autocomplete',
}

export default {
  title: 'Input/Forms/fields/Autocomplete',
  component: Autocomplete,
  args: defaultArgs,
}

const Template = (args) => {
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
      <Autocomplete<{ title: string; lastName: string }> {...args} name='title' />
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

export const Disabled = {
  ...Default,
  args: {
    name: 'dasfasdf',
    disabled: true,
  } satisfies AutocompleteProps<any>,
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
