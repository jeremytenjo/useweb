import React from 'react'
import UsewebForm from '@useweb/ui/Form'

import TabContent from './containers/TabContent/TabContent'

export default function Form() {
  return (
    <Wrapper>
      <TabContent />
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
