//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'
import Form from '@useweb/ui/Form'

import CustomField, { type CustomFieldProps } from '../src'

type FormSchema = {
  customField: string
}

const defaultArgs: CustomFieldProps<FormSchema, 'customField'> = {
  name: 'customField',
  children: 'CustomField',
}

export default {
  title: 'input/forms/fields/CustomField',
  component: CustomField,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: CustomFieldProps<FormSchema, 'customField'>) => {
  return (
    <>
      <CustomField<FormSchema, 'customField'> {...args} />
    </>
  )
}

export const Default = {
  render: (args: CustomFieldProps<FormSchema, 'customField'>) => {
    return (
      <Form<FormSchema>
        onSubmit={({ formValues }) => {
          console.log(formValues)
        }}
      >
        <Template {...args} />
      </Form>
    )
  },
}

// export const Variant = {
//  ...Default,
//  args: {
//  ...defaultArgs,
// } satisfies CustomFIeldProps
// }
