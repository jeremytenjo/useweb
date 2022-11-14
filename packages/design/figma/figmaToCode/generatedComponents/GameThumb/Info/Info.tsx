import React from 'react'
import Box from '@useweb/ui/Box'

import Stats from './Stats/Stats'
import Stats1 from './Stats/Stats'

export default function Info() {
  return (
    <Wrapper>
      <Stats />
      <Stats1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
        width: '114px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
