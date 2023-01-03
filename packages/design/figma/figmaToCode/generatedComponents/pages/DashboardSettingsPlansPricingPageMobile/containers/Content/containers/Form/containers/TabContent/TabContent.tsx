import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import Form from './containers/Form/Form'

export default function TabContent() {
  return (
    <Wrapper>
      <Header />
      <Form />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='TabContent' sx={{}}>
      {children}
    </UsewebBox>
  )
}
