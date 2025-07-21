//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'
import Form from '@useweb/ui/Form'
import Button from '@useweb/ui/Button'

import NumberField, { type NumberFieldProps } from '../src'

type FormSchema = {
  numberField: string
}

const defaultArgs: NumberFieldProps<FormSchema> = {
  name: 'numberField',
  label: 'Number Field',
  placeholder: 'Number Field',
}

export default {
  title: 'input/forms/fields/NumberField',
  component: NumberField,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: NumberFieldProps<FormSchema>) => {
  return (
    <Form
      onSubmit={(p) => {
        console.log(p.formValues)
      }}
    >
      <NumberField {...args} />

      <Button name='submit' type='submit' sx={{ mt: 3 }}>
        Submit
      </Button>
    </Form>
  )
}

export const Default = {
  render: (args: NumberFieldProps<FormSchema>) => {
    return <Template {...args} />
  },
}

export const IsCurrency = {
  ...Default,
  args: {
    ...defaultArgs,
    isCurrency: true,
  } satisfies NumberFieldProps<FormSchema>,
}

export const IsRequired = {
  ...Default,
  args: {
    ...defaultArgs,
    isRequired: true,
  } satisfies NumberFieldProps<FormSchema>,
}

export const WithOnChange = {
  ...Default,
  args: {
    ...defaultArgs,
    onChange: ({ value }) => {
      console.log('NumberField onChange:', value)
    },
  } satisfies NumberFieldProps<FormSchema>,
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } satisfies NumberFieldProps<FormSchema>
// }
