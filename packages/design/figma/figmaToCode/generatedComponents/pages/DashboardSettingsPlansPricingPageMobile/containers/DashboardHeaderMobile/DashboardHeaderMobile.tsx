import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import HamburgerMenuIcon from '../../../../icons/HamburgerMenu/HamburgerMenu'

import Logo from './containers/Logo/Logo'

export default function DashboardHeaderMobile() {
  return (
    <Wrapper>
      <Logo />
      <HamburgerMenuIcon sx={{}} viewBox='0 0 29.586334228515625 19.5' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='DashboardHeaderMobile' sx={{}}>
      {children}
    </UsewebBox>
  )
}
