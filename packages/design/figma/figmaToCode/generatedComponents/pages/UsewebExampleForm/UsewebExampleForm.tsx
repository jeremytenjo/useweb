import React from 'react'
import UsewebForm from '@useweb/ui/Form'
import UsewebTextfield from '@useweb/ui/TextField'
import UsewebSelect from '@useweb/ui/Select'

export default function UsewebExampleForm() {
  return (
    <Wrapper>
      <UsewebTextfield name='CreatorSearch' placeholder='CreatorSearch' />
      <UsewebSelect
        name='Vehicles '
        label='Vehicles '
        options={[{ value: 'option', label: 'Option 1' }]}
      />
      <UsewebTextfield name='Textarea' placeholder='Textarea' multine />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebForm
      data-id='UsewebExampleForm'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '238.2px',
        height: '132px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
      onSubmit={(formProps) => console.log(formProps)}
    >
      {children}
    </UsewebForm>
  )
}
