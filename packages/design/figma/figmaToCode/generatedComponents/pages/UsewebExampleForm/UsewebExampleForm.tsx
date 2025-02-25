import React from 'react'
import Form from '@useweb/ui/Form'
import TextField from '@useweb/ui/TextField'
import UsewebSelect from '@useweb/ui/Select'

export type UsewebExampleFormProps = any

export default function UsewebExampleForm() {
  return (
    <Wrapper>
      <TextField name='CreatorSearchTextfield' placeholder='CreatorSearchTextfield' />
      <UsewebSelect
        name='Vehicles '
        label='Vehicles '
        options={[{ value: 'option', label: 'Option 1' }]}
      />
      <TextField name='Textarea' placeholder='Textarea' multiline />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Form
      data-id='UsewebExampleForm'
      sx={{
        display: 'grid',
        alignContent: 'start',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
      onSubmit={(formProps) => {
        return console.log(formProps)
      }}
    >
      {children}
    </Form>
  )
}
