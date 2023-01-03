import React from 'react'
import UsewebForm from '@useweb/ui/Form'
import UsewebTextField from '@useweb/ui/TextField'
import UsewebSelect from '@useweb/ui/Select'

export default function UsewebExampleForm() {
  return (
    <Wrapper>
      <UsewebTextField
        name='CreatorSearchTextfield'
        placeholder='CreatorSearchTextfield'
      />
      <UsewebSelect
        name='Vehicles '
        label='Vehicles '
        options={[{ value: 'option', label: 'Option 1' }]}
      />
      <UsewebTextField name='Textarea' placeholder='Textarea' multine />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebForm
      data-id='UsewebExampleForm'
      sx={{}}
      onSubmit={(formProps) => console.log(formProps)}
    >
      {children}
    </UsewebForm>
  )
}
