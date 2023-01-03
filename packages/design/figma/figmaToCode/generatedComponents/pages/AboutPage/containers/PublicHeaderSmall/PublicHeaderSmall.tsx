import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import BrickBackground from './containers/BrickBackground/BrickBackground'
import PublicHeaderDesktopLoggedin from './containers/PublicHeaderDesktopLoggedin/PublicHeaderDesktopLoggedin'

export default function PublicHeaderSmall() {
  return (
    <Wrapper>
      <BrickBackground />
      <PublicHeaderDesktopLoggedin />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='PublicHeaderSmall' sx={{}}>
      {children}
    </UsewebBox>
  )
}
