import Form from '../../../Form/src'
import RichTextEditor, { type RichTextEditorProps } from '../src'

const defaultArgs: RichTextEditorProps<any> = {
  name: 'hello',
  placeholder: 'Write a comment...',
}

export default {
  title: 'Input/Forms/fields/RichTextEditor',
  args: defaultArgs,
}

type FormSchema = {
  name: string
}

const Template = (args: any) => {
  const onSubmit = ({ formValues }) => {
    console.log(formValues)
  }

  return (
    <Form onSubmit={onSubmit}>
      <RichTextEditor<FormSchema> {...args} />
    </Form>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

export const WithBoldText = {
  ...Default,
  args: {
    ...defaultArgs,
    toolbarButtons: {
      bold: true,
    },
  } as RichTextEditorProps<FormSchema>,
}

export const WithFileUpload = {
  ...Default,
  args: {
    ...defaultArgs,
    toolbarButtons: {
      image: {},
    },
  } as RichTextEditorProps<FormSchema>,
}
