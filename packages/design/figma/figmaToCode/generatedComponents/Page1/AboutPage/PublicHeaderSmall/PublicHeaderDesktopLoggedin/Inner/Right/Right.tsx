import React from 'react'
import Box from '@useweb/ui/Box'

import Navigation from './Navigation/Navigation'
import Ctas from './Ctas/Ctas'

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
    <Box
      data-id='Right'
      sx={{
        display: 'grid',
        width: '707px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '84px',
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
