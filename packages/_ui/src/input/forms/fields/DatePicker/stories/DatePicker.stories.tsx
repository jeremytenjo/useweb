//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'

import Form from '../../../Form/src'
import DatePicker, { type DatePickerProps } from '../src/index'

const defaultArgs: DatePickerProps = {
  name: 'date',
  label: 'DatePicker',
}

export default {
  title: 'input/forms/fields/DatePicker',
  args: defaultArgs,
}

const Template = (args: DatePickerProps) => {
  return (
    <Form
      onSubmit={(formValues) => {
        console.log(formValues)
      }}
    >
      <DatePicker {...args} />

      <Button
        name='submit'
        type='submit'
        sx={{
          mt: 2,
        }}
      >
        Submit
      </Button>
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: DatePickerProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
