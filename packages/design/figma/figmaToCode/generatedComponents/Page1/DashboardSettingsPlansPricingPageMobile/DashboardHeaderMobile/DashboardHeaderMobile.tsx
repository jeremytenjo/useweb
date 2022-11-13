import React from 'react'
import Box from '@useweb/ui/Box'

import Logo from './Logo/Logo'
import MenuButton from './MenuButton/MenuButton'

export default function DashboardHeaderMobile() {
  return (
    <Wrapper>
      <Logo />
      <MenuButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='DashboardHeaderMobile'
      sx={{
        display: 'grid',
        width: '360px',
        height: '71.38px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
