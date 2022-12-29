import React from 'react'
import UsewebForm from '@useweb/ui/Form'
import UsewebTextfield from '@useweb/ui/Textfield'

export default function UsewebExampleForm() {
  return (
    <Wrapper>
      <UsewebTextfield name='CreatorSearch' placeholder='CreatorSearch' />
      <UsewebTextfield name='BrandSearch' placeholder='BrandSearch' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebForm
      data-id='UsewebExampleForm'
      sx={{
        display: 'grid',
        width: '238.2px',
        height: '82px',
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
