//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../Form/src'
import CheckboxPill, { type CheckboxPillProps } from '../src/index'

const defaultArgs: CheckboxPillProps<any> = {
  title: 'Checkbox Pill',
  name: 'CheckboxPill',
}

export default {
  title: 'Input/Forms/fields/CheckboxPill',
  component: CheckboxPill,
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <Form onSubmit={onSubmit}>
      <CheckboxPill<{ title: string; lastName: string }> {...args} name='title' />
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
  } satisfies CheckboxPillProps<any>,
}

export const PlaceLabelLeft = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'Label',
    placeLabelLeft: true,
  } satisfies CheckboxPillProps<any>,
}

export const Disabled = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'Label',
    disabled: true,
  } satisfies CheckboxPillProps<any>,
}

export const DisableCheckIconHoverEffect = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'Label',
    disableCheckIconHoverEffect: true,
  } satisfies CheckboxPillProps<any>,
}

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
