//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Form from '../../../Form/src'
import RangeSlider, { type RangeSliderProps } from '../src/index'

const defaultArgs: RangeSliderProps<any> = {
  minName: 'min',
  maxName: 'max',
  min: 1,
  max: 100,
}

export default {
  title: 'Input/Forms/fields/RangeSlider',
  component: RangeSlider,
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <Form onSubmit={onSubmit}>
      <RangeSlider<{ title: string; lastName: string }> {...args} name='title' />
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
    label: 'Label',
    placeLabelRight: true,
  },
}

export const ValueAffix = {
  ...Default,
  args: {
    max: 10,
    maxName: 'max',
    min: 1,
    minName: 'min',
    minValueAffix: 'a',
    maxValueAffix: 'b',
  } satisfies RangeSliderProps<any>,
}
