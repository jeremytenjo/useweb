import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import OtherCenterHello from './containers/OtherCenterHello/OtherCenterHello'

export default function Other() {
  return (
    <Wrapper>
      <OtherCenterHello />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Other' sx={{}}>
      {children}
    </UsewebBox>
  )
}
