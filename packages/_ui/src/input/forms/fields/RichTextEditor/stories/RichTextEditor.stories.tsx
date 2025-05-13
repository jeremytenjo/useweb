import Form from '../../../Form/src'
import RichTextEditor, { RichTextEditorProps } from '../src'

export default {
  title: 'Input/Forms/fields/RichTextEditor',
  args: {
    name: 'hello',
    toolbarButtons: { image: {} },
    placeholder: 'Write a comment...',
  } satisfies RichTextEditorProps<any>,
}

type FormSchema = {
  name: string
}

const Template = (args: RichTextEditorProps<any>) => {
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
