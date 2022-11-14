import React from 'react'
import Box from '@useweb/ui/Box'

import Circle from './Circle/Circle'

export default function Frame239220() {
  return (
    <Wrapper>
      <Circle />
      <Rectangle2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239220'
      sx={{
        display: 'grid',
        width: '100%',
        height: '32px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle2 = () => {
  return (
    <Box
      data-id='Rectangle2'
      sx={{
        width: '119px',
        height: '2px',
        color: 'rgba(70, 229, 153, 1)',
        backgroundColor: 'rgba(70, 229, 153, 1)',
      }}
    >
      Rectangle2
    </Box>
  )
}
