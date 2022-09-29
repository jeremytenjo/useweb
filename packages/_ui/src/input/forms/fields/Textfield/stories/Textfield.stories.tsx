//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Text from '../../../../../dataDisplay/Text/src'
import Form from '../../../Form/src'

import { Textfield, type TextfieldProps } from './component'
import Docs from './Textfield.docs'

const defaultArgs: TextfieldProps = {
  name: 'Textfield',
}

export default {
  title: 'Input/Forms/fields/Textfield',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <Form onSubmit={onSubmit}>
      <Textfield {...args} />
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const variantArgs: TextfieldProps = {
  name: 'World',
  registerProps: {
    pattern: {
      value:
        /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,
      message: 'Invalid link, please try another one.',
    },
  },
}

export const Validate = {
  ...Default,
  args: variantArgs,
}

const RequiredArgs: TextfieldProps = {
  name: 'World',
  required: 'required field',
}

export const Required = {
  ...Default,
  args: RequiredArgs,
}

const LabelArgs: TextfieldProps = {
  name: 'World',
  required: 'required field',
  label: <Text text='Video Url' />,
  labelWrapperSx: {
    mb: '15px',
  },
}

export const Label = {
  ...Default,
  args: LabelArgs,
}

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
