import React from 'react'
import Box from '@useweb/ui/Box'

import LogosVisa from './LogosVisa/LogosVisa'
import Info1 from './Info/Info'

export default function Info() {
  return (
    <Wrapper>
      <LogosVisa />
      <Info1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
        width: '244px',
        height: '70px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
