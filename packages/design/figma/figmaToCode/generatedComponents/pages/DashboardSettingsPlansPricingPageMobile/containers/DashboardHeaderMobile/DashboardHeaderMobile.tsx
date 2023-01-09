import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import HamburgerMenuIcon from '../../../../icons/HamburgerMenu/HamburgerMenu'

import Logo from './containers/Logo/Logo'

export type DashboardHeaderMobileProps = any

export default function DashboardHeaderMobile() {
  return (
    <Wrapper>
      <Logo />
      <HamburgerMenuIcon
        sx={{ width: '29.59px', height: '19.5px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 29.586334228515625 19.5'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='DashboardHeaderMobile'
      sx={{
        display: 'grid',
        width: '360px',
        height: '64.34px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
