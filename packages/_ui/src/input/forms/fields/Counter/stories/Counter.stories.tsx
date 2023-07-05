//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../Form/src'
import Counter, { type CounterProps } from '../src/index'

const defaultArgs: CounterProps<any> = {
  name: 'Counter',
}

export default {
  title: 'Input/Forms/fields/Counter',
  component: Counter,
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <Form onSubmit={onSubmit}>
      <Counter<{ title: string; lastName: string }> {...args} name='title' />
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
