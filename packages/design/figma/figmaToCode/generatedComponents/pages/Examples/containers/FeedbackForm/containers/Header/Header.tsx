import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CloseButtonIcon from '../../../../../../icons/CloseButton/CloseButton'

export default function Header() {
  return (
    <Wrapper>
      <WhatSOnYourMindText />
      <CloseButtonIcon sx={{}} viewBox='0 0 11 11' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Header' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const WhatSOnYourMindText = () => {
  return <UsewebText text={`What's on your mind?`} sx={{}} />
}
