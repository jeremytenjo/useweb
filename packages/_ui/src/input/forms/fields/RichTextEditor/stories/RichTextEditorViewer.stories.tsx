import Box from '@useweb/ui/Box'

import RichTextEditorViewer, {
  type RichTextEditorViewerProps,
} from '../src/RichTextEditorViewer/RichTextEditorViewer'

const sampleContent = JSON.stringify([
  {
    type: 'paragraph',
    children: [
      { text: 'This is a ' },
      { text: 'read-only', bold: true },
      { text: ' viewer for rich text content.' },
    ],
  },
])

const defaultArgs: RichTextEditorViewerProps = {
  value: sampleContent,
}

export default {
  title: 'Input/Forms/fields/RichTextEditorViewer',
  args: defaultArgs,
}

const Template = (args: RichTextEditorViewerProps) => {
  return (
    <Box
      sx={{
        backgroundColor: 'neutral.300',
        border: '1px solid',
        borderColor: 'neutral.300',
        borderRadius: '14px',
        p: 1,
        fontSize: '14px',
        color: 'neutral.100',
        minHeight: ['200px', '400px'],
      }}
    >
      <RichTextEditorViewer {...args} />
    </Box>
  )
}

export const Default = {
  render: (args: RichTextEditorViewerProps) => {
    return <Template {...args} />
  },
}

export const Empty = {
  ...Default,
  args: {
    value: '',
  } as RichTextEditorViewerProps,
}

export const WithComplexFormatting = {
  ...Default,
  args: {
    value: JSON.stringify([
      {
        type: 'paragraph',
        children: [{ text: 'Paragraph 1' }],
      },
      {
        type: 'paragraph',
        children: [
          { text: 'Paragraph 2 with ' },
          { text: 'bold text', bold: true },
          { text: ' in it.' },
        ],
      },
      {
        type: 'paragraph',
        children: [{ text: 'Paragraph 3' }],
      },
    ]),
  } as RichTextEditorViewerProps,
}
