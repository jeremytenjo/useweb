import React from 'react'
import UsewebForm from '@useweb/ui/Form'

import Header from './containers/Header/Header'
import ChooseYourPlan from './containers/ChooseYourPlan/ChooseYourPlan'

export default function Form() {
  return (
    <Wrapper>
      <Header />
      <ChooseYourPlan />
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
