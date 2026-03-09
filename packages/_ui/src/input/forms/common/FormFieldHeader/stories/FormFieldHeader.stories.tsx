//https://storybook.js.org/docs/react/writing-docs/docs-page

import Component from '../src'

const defaultArgs = {}

export default {
  title: 'Input/Forms/Common/FormFieldHeader',
  args: defaultArgs,
}

const Template = (args) => {
  return <Component {...args} />
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}
