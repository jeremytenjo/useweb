//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Form from '@useweb/ui/Form'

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

export const InForm = {
  render: () => {
    return (
      <Form
        onSubmit={(formValues) => {
          console.log(formValues)
        }}
      >
        <InputFile name='profilePhoto' />
      </Form>
    )
  },
}

export const InFormDefaultFile = {
  render: () => {
    return (
      <Form
        onSubmit={(formValues) => {
          console.log(formValues)
        }}
        defaultValues={{
          profilePhoto:
            'https://images.unsplash.com/photo-1685287210858-7f23c1da3375?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=714&q=80',
        }}
      >
        <InputFile name='profilePhoto' />
      </Form>
    )
  },
}
