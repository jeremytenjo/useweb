//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Form from '@useweb/ui/Form'

import RouterLinkedSelect, { type RouterLinkedSelectProps } from '../src/index'

const defaultArgs: RouterLinkedSelectProps = {
  defaultValue: () => {
    return 'defaultValue'
  },
  label: 'Label',
  onChange: ({ value }) => {
    return console.log(value)
  },
  options: [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
  ],
}

export default {
  title: 'dataDisplay/RouterLinkedSelect',
  args: defaultArgs,
}

const Template = (args: RouterLinkedSelectProps) => {
  return (
    <>
      <RouterLinkedSelect {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return (
      <Form onSubmit={() => {}}>
        <Template {...args} />
      </Form>
    )
  },
}

// const variantArgs: RouterLinkedSelectProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
