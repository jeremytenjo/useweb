//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../Form/src'
import SelectPill, { type SelectPillProps } from '../src/index'

const defaultArgs: SelectPillProps<any> = {
  name: 'SelectPill',
  label: 'Countries',
  options: [
    { label: 'United States', value: 'us' },
    { label: 'Canada', value: 'ca' },
    { label: 'Mexico', value: 'mx' },
    { label: 'Mexico', value: 'ma' },
    { label: 'Mexico', value: 'mr' },
    { label: 'Mexico', value: 'ml' },
  ],
}

export default {
  title: 'Input/Forms/fields/SelectPill',
  component: SelectPill,
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <Form onSubmit={onSubmit}>
      <SelectPill<{ title: string; lastName: string }, any> {...args} name='title' />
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
