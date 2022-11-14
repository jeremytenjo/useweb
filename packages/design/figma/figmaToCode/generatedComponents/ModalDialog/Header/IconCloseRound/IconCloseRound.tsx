import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconCloseRound() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '23px', height: '23px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 23 23'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconCloseRound'
      sx={{
        display: 'grid',
        width: '23px',
        height: '23px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
