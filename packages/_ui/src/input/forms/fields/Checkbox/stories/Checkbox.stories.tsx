//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../Form/src'
import Checkbox, { type CheckboxProps } from '../src/index'

const defaultArgs: CheckboxProps<any> = {
  name: 'Checkbox',
}

export default {
  title: 'Input/Forms/fields/Checkbox',
  component: Checkbox,
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <Form onSubmit={onSubmit}>
      <Checkbox<{ title: string; lastName: string }> {...args} name='title' />
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

export const WithLabel = {
  ...Default,
  args: {
    label: 'Label',
  },
}

export const PlaceLabelRight = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'Label',
    placeLabelRight: true,
  } satisfies CheckboxProps<any>,
}

export const PlaceLabelLeft = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'Label',
    placeLabelLeft: true,
  } satisfies CheckboxProps<any>,
}

export const Disabled = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'Label',
    disabled: true,
  } satisfies CheckboxProps<any>,
}

export const DisableCheckIconHoverEffect = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'Label',
    disableCheckIconHoverEffect: true,
  } satisfies CheckboxProps<any>,
}

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
