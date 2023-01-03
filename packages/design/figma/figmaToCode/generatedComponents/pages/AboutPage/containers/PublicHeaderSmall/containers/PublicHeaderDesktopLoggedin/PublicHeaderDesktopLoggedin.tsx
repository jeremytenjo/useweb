import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Inner from './containers/Inner/Inner'

export default function PublicHeaderDesktopLoggedin() {
  return (
    <Wrapper>
      <Inner />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='PublicHeaderDesktopLoggedin' sx={{}}>
      {children}
    </UsewebBox>
  )
}
