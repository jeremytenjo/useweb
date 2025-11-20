import React from 'react'
import type { Descendant } from 'slate'
import { createEditor, Transforms } from 'slate'
import { Slate, withReact } from 'slate-react'
import { withHistory } from 'slate-history'
import RichTextEditorEditable, {
  type RichTextEditorEditableProps,
} from '../src/RichTextEditorEditable/RichTextEditorEditable'
import {
  RichTextEditorImageUploadTriggerButton,
  withImages,
} from '../src/RichTextEditorEditable/customElements/RichTextEditorImageUpload/RichTextEditorImageUpload'
import { RichTextEditorBoldTriggerButton } from '../src/RichTextEditorEditable/customFormatting/RichTextEditorBold/RichTextEditorBold'
import Box from '@useweb/ui/Box'
import Form from '@useweb/ui/Form'

const defaultArgs: RichTextEditorEditableProps<any> = {
  placeholder: 'Write your content here...',
}

export default {
  title: 'Input/Forms/fields/RichTextEditorEditable',
  args: defaultArgs,
}

const Template = (args: RichTextEditorEditableProps<any>) => {
  const [editor] = React.useState(() => {
    return withImages(withHistory(withReact(createEditor())))
  })

  const initialValue: Descendant[] = [
    {
      type: 'paragraph',
      children: [{ text: '' }],
    },
  ]

  return (
    <Form
      onSubmit={({ formValues }) => {
        console.log(formValues)
      }}
    >
      <Slate editor={editor} initialValue={initialValue}>
        <Box
          sx={{
            backgroundColor: 'neutral.300',
            border: '1px solid',
            borderColor: 'neutral.300',
            borderRadius: '14px',
          }}
        >
          <Box
            sx={{
              borderBottom: '1px solid',
              borderColor: 'neutral.250',
              p: 1,
              display: 'flex',
              gap: 1,

              '& [data-toolbarbutton-active="true"]': {
                backgroundColor: 'neutral.250',
              },
            }}
          >
            <RichTextEditorImageUploadTriggerButton />
            <RichTextEditorBoldTriggerButton />
          </Box>

          <Box
            sx={{
              p: 1,
              fontSize: '14px',
              color: 'neutral.100',
              outline: 'none !important',
              minHeight: ['200px !important', '400px !important'],
            }}
          >
            <RichTextEditorEditable<any>
              {...args}
              toolbarButtons={{
                bold: true,
                image: {},
              }}
            />
          </Box>
        </Box>
      </Slate>
    </Form>
  )
}

export const Default = {
  render: (args: RichTextEditorEditableProps<any>) => {
    return <Template {...args} />
  },
}

export const WithoutToolbar = {
  ...Default,
  args: {
    ...defaultArgs,
  } as RichTextEditorEditableProps<any>,
}

export const ReadOnly = {
  ...Default,
  args: {
    ...defaultArgs,
    readOnly: true,
  } as RichTextEditorEditableProps<any>,
}
