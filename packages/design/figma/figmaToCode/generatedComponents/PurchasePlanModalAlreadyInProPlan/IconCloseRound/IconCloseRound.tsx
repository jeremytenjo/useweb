import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconCloseRound() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '30px', height: '30px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 30 30'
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
        width: '30px',
        height: '30px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
