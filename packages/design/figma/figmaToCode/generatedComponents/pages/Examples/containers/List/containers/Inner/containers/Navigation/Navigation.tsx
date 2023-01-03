import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import NavLinks from './containers/NavLinks/NavLinks'
import Ctas from './containers/Ctas/Ctas'

export default function Navigation() {
  return (
    <Wrapper>
      <NavLinks />
      <Ctas />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Navigation' sx={{}}>
      {children}
    </UsewebBox>
  )
}
