import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconCheckmark() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '16.84px', height: '16.84px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 16.83544921875 16.83544921875'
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
        width: '16.84px',
        height: '16.84px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
