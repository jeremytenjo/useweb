import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Label from './containers/Label/Label'
import Placeholder from './containers/Placeholder/Placeholder'

export default function Email() {
  return (
    <Wrapper>
      <Label />
      <Placeholder />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Email' sx={{}}>
      {children}
    </UsewebBox>
  )
}
