import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Form from './containers/Form/Form'

export default function LogIn() {
  return (
    <Wrapper>
      <LogIn0Text />
      <Form />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='LogIn' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const LogIn0Text = () => {
  return <UsewebText text={`LogIn`} sx={{}} />
}
