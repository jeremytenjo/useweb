import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CloseButtonIcon from '../../../../icons/CloseButton/CloseButton'

export default function Header() {
  return (
    <Wrapper>
      <TitleText />
      <CloseButtonIcon sx={{}} viewBox='0 0 12 12' />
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

const TitleText = () => {
  return <UsewebText text={`Title`} sx={{}} />
}
