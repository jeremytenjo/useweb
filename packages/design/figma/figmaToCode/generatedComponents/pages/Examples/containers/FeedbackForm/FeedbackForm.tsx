import React from 'react'
import UsewebForm from '@useweb/ui/Form'

import Header from './containers/Header/Header'
import Labels from './containers/Labels/Labels'
import Footer from './containers/Footer/Footer'

export default function FeedbackForm() {
  return (
    <Wrapper>
      <Header />
      <Labels />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebForm
      data-id='FeedbackForm'
      sx={{}}
      onSubmit={(formProps) => console.log(formProps)}
    >
      {children}
    </UsewebForm>
  )
}
