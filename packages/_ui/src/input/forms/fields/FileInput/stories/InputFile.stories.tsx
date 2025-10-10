//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Form from '@useweb/ui/Form'
import Button from '@useweb/ui/Button'
import Box from '@useweb/ui/Box'
import TextField from '@useweb/ui/TextField'

import FileInput, { type FileInputProps } from '../src'

const defaultArgs: FileInputProps<any> = {
  name: 'fileInput',
  onFileInput({ files }) {
    console.log(files)
  },
}

export default {
  title: 'input/Forms/fields/FileInput',
  args: defaultArgs,
}

const Template = (args) => {
  return (
    <Form
      onSubmit={({ formValues }) => {
        console.log('formValues', formValues)
      }}
      defaultValues={args.formArgs?.defaultValues as any}
      sx={{
        display: 'grid',
        gap: 2,
      }}
    >
      <FileInput<any> {...args} />
      <TextField name='name' label='' />
      <Box data-id='Hi' sx={{}}>
        <Button
          name='submit'
          type='submit'
          sx={{
            width: 'fit-content',
            mt: 2,
          }}
        >
          Submit
        </Button>
      </Box>
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const variantArgs: FileInputProps<any> = {
  ...defaultArgs,
}

export const WithAddedFile = {
  ...Default,
  args: {
    ...variantArgs,
    inputProps: { accept: 'image/*' },
    formArgs: {
      defaultValues: {
        fileInput: [
          {
            src: 'https://images.unsplash.com/photo-1685287210858-7f23c1da3375?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=714&q=80',
            type: 'image',
          },
        ],
      },
    },
  },
}
export const WithAddedFiles = {
  ...Default,
  args: {
    ...variantArgs,
    inputProps: { multiple: true, accept: 'image/*' },
    formArgs: {
      defaultValues: {
        fileInput: [
          {
            src: 'https://images.unsplash.com/photo-1685287210858-7f23c1da3375?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=714&q=80',
            type: 'image',
          },
          {
            src: 'https://images.unsplash.com/photo-1685287210858-7f23c1da3375?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=714&q=8',
            type: 'doc',
            name: 'My document',
          },
        ],
      },
    },
  },
}

export const Multiple = {
  ...Default,
  args: { ...variantArgs, inputProps: { multiple: true } },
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

export const InFormDefaultFile = {
  ...Default,
  args: {
    ...variantArgs,
    defaultValues: {
      fileInput: [
        {
          src: 'https://images.unsplash.com/photo-1685287210858-7f23c1da3375?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=714&q=80',
          type: 'image',
        },
      ],
    },
  },
}

export const InFormError = {
  ...Default,
  args: {
    ...variantArgs,
    required: 'Missing file',
  },
}

export const Disabled = {
  ...Default,
  args: {
    ...variantArgs,
    disabled: true,
  },
}

export const InFormDocumentInput = {
  ...Default,
  args: {
    ...variantArgs,
    required: 'Missing file',
    inputProps: {
      multiple: true,
    },
  },
}
