import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_177 from './containers/Frame_177/Frame_177'
import Frame_191 from './containers/Frame_191/Frame_191'

export default function Frame_192() {
  return (
    <Wrapper>
      <Frame_177 />
      <Frame_191 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_192' sx={{}}>
      {children}
    </UsewebBox>
  )
}
