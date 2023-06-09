//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import InputFile, { type FileInputProps } from '../src'

import Docs from './InputFile.docs'

const defaultArgs: FileInputProps = {
  onFileInput({ file }) {
    console.log(file)
  },
}

export default {
  title: 'input/Forms/fields/InputFile',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args: FileInputProps) => {
  return (
    <>
      <InputFile {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const variantArgs: FileInputProps = {
  ...defaultArgs,
  previewImageProps: {
    showImagePreview: true,
  },
}

export const ImagePreview = {
  ...Default,
  args: variantArgs,
}

export const Error = {
  ...Default,
  args: { ...variantArgs, error: 'Error message' },
}

export const Title = {
  ...Default,
  args: { ...variantArgs, title: 'Name' },
}

export const Hint = {
  ...Default,
  args: { ...variantArgs, title: 'Name', hint: 'It has to be an image' },
}
