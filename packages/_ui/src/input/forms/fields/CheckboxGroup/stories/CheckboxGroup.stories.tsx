//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Form from '../../../Form/src'
import Button from '@mui/material/Button'

import CheckboxGroup, { type CheckboxGroupProps } from '../src/index'

type FormSchema = {
  categories: string[]
}

const defaultArgs: CheckboxGroupProps<FormSchema, ('horror' | 'action' | 'comedy')[]> = {
  name: 'categories',
  options: [
    {
      label: 'Horror',
      value: 'horror',
    },

    {
      label: 'Action',
      value: 'action',
    },

    {
      label: 'Comedy',
      value: 'comedy',
    },
  ],
}

export default {
  title: 'input/forms/fields/CheckboxGroup',
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values.formValues)
  }

  return (
    <>
      <Form onSubmit={onSubmit} sx={{ display: 'grid', gap: 2, justifyContent: 'start' }}>
        <CheckboxGroup
          {...args}
          onChange={(props) => {
            console.log('change', props)
          }}
          label='Enable'
          hint='This is a hint'
        />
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

// const variantArgs: CheckboxGroupProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
