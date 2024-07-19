//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'

import Text from '../../../../../dataDisplay/Text/src'
import Form from '../../../Form/src'
import type { TextFieldProps } from '../src'

import { TextField } from './component'

const defaultArgs: TextFieldProps<any> = {
  name: 'TextField',
}

export default {
  title: 'Input/Forms/fields/TextField',
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = ({ formValues }) => {
    console.log(formValues)
  }

  return (
    <Form onSubmit={onSubmit}>
      <TextField<{ title: string; lastName: string }> {...args} name='title' />

      <div>
        <Button
          name='sub'
          type='submit'
          sx={{
            mt: 3,
          }}
        >
          Submit
        </Button>
      </div>
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const variantArgs: TextFieldProps<any> = {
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

const RequiredArgs: TextFieldProps<any> = {
  name: 'World',
  required: 'required field',
}

export const Required = {
  ...Default,
  args: RequiredArgs,
}

const LabelArgs: TextFieldProps<any> = {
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

const PasswordArgs: TextFieldProps<any> = {
  name: 'withpass',
  type: 'password',
}

export const Password = {
  ...Default,
  args: PasswordArgs,
}

const IsNumberArgs: TextFieldProps<any> = {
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

export const LabelRightIcon = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'here is a label',
    labelRightIcon: <p>asdf</p>,
  },
}

export const Multiline = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'here is a label',
    labelRightIcon: <p>asdf</p>,
    multiline: true,
  } satisfies TextFieldProps<any>,
}

export const MaxLength = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'here is a label',
    labelRightIcon: <p>asdf</p>,
    multiline: true,
    maxLength: 1500,
  } satisfies TextFieldProps<any>,
}

export const MaxLengthLabel = {
  ...Default,
  args: {
    ...defaultArgs,
    label: 'here is a label',
    labelRightIcon: <p>asdf</p>,
    multiline: true,
    maxLength: 15,
    maxLengthLabel: (p) => {
      return `You have ${p.valueLength} of ${p.maxLength} characters left`
    },
  } satisfies TextFieldProps<any>,
}
// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
