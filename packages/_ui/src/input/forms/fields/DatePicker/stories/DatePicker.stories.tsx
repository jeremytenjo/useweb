//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'

import Form from '../../../Form/src'
import DatePicker, { type DatePickerProps } from '../src/index'

const defaultArgs: DatePickerProps<any> = {
  name: 'date',
  label: 'DatePicker',
}

export default {
  title: 'input/forms/fields/DatePicker',
  args: defaultArgs,
}

const Template = (args: DatePickerProps<any>) => {
  return (
    <Form
      defaultValues={{
        date: '2023-03-31T17:47:04.000Z',
      }}
      onSubmit={(formValues) => {
        console.log(formValues)
      }}
    >
      <DatePicker
        {...args}
        onChange={(n) => {
          return console.log(n)
        }}
        name='date'
      />

      <div>
        <Button
          name='submit'
          type='submit'
          sx={{
            mt: 2,
          }}
        >
          Submit
        </Button>
      </div>
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: DatePickerProps<any> = {
//  name: 'World',
// }

export const Empty = {
  render: () => {
    return (
      <Form
        onSubmit={(formValues) => {
          console.log(formValues)
        }}
      >
        <DatePicker name='datep' />
      </Form>
    )
  },
}

export const Disabled = {
  ...Default,
  args: {
    disabled: true,
  } satisfies Partial<DatePickerProps<any>>,
}
