import React from 'react'
import Box from '@useweb/ui/Box'

import Navigation from './Navigation/Navigation'
import Ctas from './Ctas/Ctas'

export default function Left() {
  return (
    <Wrapper>
      <Navigation />
      <Ctas />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Left'
      sx={{
        display: 'grid',
        width: '706px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '66px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
