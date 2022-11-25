import React from 'react'
import Box from '@useweb/ui/Box'

import Breadcrumb from './containers/Breadcrumb/Breadcrumb'
import Right from './containers/Right/Right'

export default function Header() {
  return (
    <Wrapper>
      <Breadcrumb />
      <Right />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '1708px',
        height: '68px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderBottom: '1px solid rgba(0, 0, 0, 1)',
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
