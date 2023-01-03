import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Navigation from './containers/Navigation/Navigation'
import Ctas from './containers/Ctas/Ctas'

export default function Right() {
  return (
    <Wrapper>
      <Navigation />
      <Ctas />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Right' sx={{}}>
      {children}
    </UsewebBox>
  )
}
