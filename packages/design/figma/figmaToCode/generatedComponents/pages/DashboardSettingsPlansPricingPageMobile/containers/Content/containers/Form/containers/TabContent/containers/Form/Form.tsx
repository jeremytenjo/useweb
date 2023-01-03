import React from 'react'
import UsewebForm from '@useweb/ui/Form'

import Form0 from './containers/Form/Form'

export default function Form() {
  return (
    <Wrapper>
      <Form0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebForm data-id='Form' sx={{}} onSubmit={(formProps) => console.log(formProps)}>
      {children}
    </UsewebForm>
  )
}
