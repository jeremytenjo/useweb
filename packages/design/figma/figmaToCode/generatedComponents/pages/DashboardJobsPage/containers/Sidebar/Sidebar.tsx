import React from 'react'
import Box from '@useweb/ui/Box'

import LogoArea from './containers/LogoArea/LogoArea'
import Dashboard from './containers/Dashboard/Dashboard'
import Account from './containers/Account/Account'

export default function Sidebar() {
  return (
    <Wrapper>
      <LogoArea />
      <Dashboard />
      <Account />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Sidebar'
      sx={{
        display: 'grid',
        width: '100%',
        height: '992px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderRight: '1px solid rgba(0, 0, 0, 1)',
        gridAutoFlow: 'row',
        gridGap: '30px',
        justifyContent: 'center',
        alignContent: 'start',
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
