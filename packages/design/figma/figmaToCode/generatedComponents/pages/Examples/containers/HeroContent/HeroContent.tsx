import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Info from './containers/Info/Info'
import IntroVideo from './containers/IntroVideo/IntroVideo'

export default function HeroContent() {
  return (
    <Wrapper>
      <Info />
      <IntroVideo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='HeroContent' sx={{}}>
      {children}
    </UsewebBox>
  )
}
