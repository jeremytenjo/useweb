import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconCheckmark() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '20px', height: '20px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 20 20'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconCheckmark'
      sx={{
        display: 'grid',
        width: '20px',
        height: '20px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
