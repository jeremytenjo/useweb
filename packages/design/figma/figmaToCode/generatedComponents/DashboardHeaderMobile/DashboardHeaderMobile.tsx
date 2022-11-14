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
    </Box>
  )
}
