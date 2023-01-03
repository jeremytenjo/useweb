import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import TestCont from './containers/TestCont/TestCont'

export default function Frame_239232() {
  return (
    <Wrapper>
      <TestCont />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_239232' sx={{}}>
      {children}
    </UsewebBox>
  )
}
