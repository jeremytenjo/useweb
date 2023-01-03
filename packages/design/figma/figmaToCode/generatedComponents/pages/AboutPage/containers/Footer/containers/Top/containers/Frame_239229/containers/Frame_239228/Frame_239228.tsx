import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Logo from './containers/Logo/Logo'

export default function Frame_239228() {
  return (
    <Wrapper>
      <Logo />
      <BuildAModernAndCText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Frame_239228' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const BuildAModernAndCText = () => {
  return <UsewebText text={`Dont be a player, be a creator`} sx={{}} />
}
