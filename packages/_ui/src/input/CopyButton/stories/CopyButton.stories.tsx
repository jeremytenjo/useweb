//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@useweb/ui/Button'

import CopyButton, { type CopyButtonProps } from '../src/index'

export default {
  title: 'Input/CopyButton',
  component: CopyButton,
  args: {
    text: 'Hello',
    children: (
      <Button name='Copy' sx={{}}>
        Copy
      </Button>
    ),
  } as CopyButtonProps,
}

const Template = (args) => {
  return (
    <>
      <CopyButton {...args} />
    </>
  )
}

export const Default = Template.bind({}) as any

// export const Variant = Template.bind({}) as any

// const VariantArgs: CopyButtonProps = {
//  ...defaultArgs,
//  name: 'World',
// }

// Variant.args = VariantArgs
