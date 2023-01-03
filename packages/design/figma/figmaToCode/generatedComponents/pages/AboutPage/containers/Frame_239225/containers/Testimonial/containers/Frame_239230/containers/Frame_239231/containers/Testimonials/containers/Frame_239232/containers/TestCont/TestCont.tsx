import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_168 from './containers/Frame_168/Frame_168'

export default function TestCont() {
  return (
    <Wrapper>
      <Frame_168 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='TestCont' sx={{}}>
      {children}
    </UsewebBox>
  )
}
