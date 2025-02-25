//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import PasteButton, { type PasteButtonProps } from '../src/index'

export default {
  title: 'Input/PasteButton',
  component: PasteButton,
  args: {},
}

const Template = (args) => {
  return (
    <>
      <PasteButton {...args} />
    </>
  )
}

export const Default = Template.bind({}) as any

const defaultArgs: PasteButtonProps = {
  onPaste: ({ clipboardData }) => {
    return console.log(clipboardData)
  },
}

Default.args = defaultArgs

// export const Variant = Template.bind({}) as any

// const VariantArgs: PasteButtonProps = {
//  ...defaultArgs,
//  name: 'World',
// }

// Variant.args = VariantArgs
