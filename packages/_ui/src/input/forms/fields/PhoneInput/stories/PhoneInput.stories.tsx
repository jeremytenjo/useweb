//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../Form/src'
import PhoneInput, { type PhoneInputProps } from '../src/index'

const defaultArgs: PhoneInputProps<any> = {
  name: 'PhoneInput',
}

export default {
  title: 'Input/Forms/fields/PhoneInput',
  component: PhoneInput,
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
      <PhoneInput<{ title: string; lastName: string }> {...args} name='title' />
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
  } satisfies PhoneInputProps<any>,
}
// export const Variant = {
//  ...Default,
//  args: {
// name: 'dasfasdf'
// } satisfies PhoneInputProps<any>,

// }
// export const Variant = {
//  ...Default,
//  args: {
// name: 'dasfasdf'
// } satisfies PhoneInputProps<any>,

// }
