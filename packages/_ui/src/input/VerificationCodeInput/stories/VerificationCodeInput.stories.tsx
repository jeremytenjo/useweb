//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'

import VerificationCodeInput, { type VerificationCodeInputProps } from '../src/index'

export default {
  title: 'Input/VerificationCodeInput',
  component: VerificationCodeInput,
  args: {
    text: 'Hello',
    children: (
      <Button name='Copy' sx={{}}>
        Copy
      </Button>
    ),
  } as VerificationCodeInputProps,
}

const Template = (args) => {
  return (
    <>
      <VerificationCodeInput {...args} />
    </>
  )
}

export const Default = Template.bind({}) as any

// export const Variant = Template.bind({}) as any

// const VariantArgs: VerificationCodeInputProps = {
//  ...defaultArgs,
//  name: 'World',
// }

// Variant.args = VariantArgs
