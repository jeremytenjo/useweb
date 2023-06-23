//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'

import Text from '../../../../../dataDisplay/Text/src'
import Form from '../../../Form/src'

import { TextField, type TextFieldProps } from './component'
import Docs from './TextField.docs'

const defaultArgs: TextFieldProps = {
  name: 'TextField',
}

export default {
  title: 'Input/Forms/fields/TextField',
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
      <TextField<{ title: string; lastName: string }> {...args} name='title' />
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const variantArgs: TextFieldProps = {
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

const RequiredArgs: TextFieldProps = {
  name: 'World',
  required: 'required field',
}

export const Required = {
  ...Default,
  args: RequiredArgs,
}

const LabelArgs: TextFieldProps = {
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

const PasswordArgs: TextFieldProps = {
  name: 'withpass',
  type: 'password',
}

export const Password = {
  ...Default,
  args: PasswordArgs,
}

const IsNumberArgs: TextFieldProps = {
  name: 'number',
  type: 'number',
}

export const IsNumber = {
  ...Default,
  args: IsNumberArgs,
}

export const ClearComponent = {
  ...Default,
  args: {
    name: 'World',
    required: 'required field',
    clearComponent: (
      <>
        <Button name='Clear' sx={{}}>
          Clear
        </Button>
      </>
    ),
  },
}

export const LeftIcon = {
  ...Default,
  args: {
    name: 'World',
    required: 'required field',
    LeftIcon: '$',
  },
}

export const RightIcon = {
  ...Default,
  args: {
    name: 'World',
    required: 'required field',
    RightIcon: (
      <>
        <Button name='name' sx={{}}>
          Button
        </Button>
      </>
    ),
  },
}
export const LeftAndRightIcons = {
  ...Default,
  args: {
    name: 'World',
    required: 'required field',
    LeftIcon: '$',
    RightIcon: (
      <>
        <Button name='name' sx={{}}>
          Button
        </Button>
      </>
    ),
  },
}

export const Hint = {
  ...Default,
  args: {
    label: 'World',
    hint: '30 characters max',
    name: 'World',
    required: 'required field',
    LeftIcon: '$',
    RightIcon: (
      <>
        <Button name='name' sx={{}}>
          Button
        </Button>
      </>
    ),
  },
}

export const AutoHeightSizeMultiline = {
  ...Default,
  args: {
    label: 'World',
    hint: '30 characters max',
    name: 'World',
    required: 'required field',
    multine: true,
  },
}
export const Disabled = {
  ...Default,
  args: {
    disabled: true,
  },
}

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
