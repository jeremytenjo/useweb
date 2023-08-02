//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../Form/src'
import Radio, { type RadioProps } from '../src/index'

const defaultArgs: RadioProps<any> = {
  name: 'Radio',
}

export default {
  title: 'Input/Forms/fields/Radio',
  component: Radio,
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <Form onSubmit={onSubmit}>
      <Radio<{ title: string; lastName: string }> {...args} name='title' />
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
//  args: variantArgs
// }
