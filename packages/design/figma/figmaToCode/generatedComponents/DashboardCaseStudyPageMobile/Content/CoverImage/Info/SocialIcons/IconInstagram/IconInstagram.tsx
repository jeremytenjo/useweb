import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconInstagram() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '19.02px', height: '19.02px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 19.0166015625 19.017578125'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconInstagram'
      sx={{
        display: 'grid',
        width: '19.02px',
        height: '19.02px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
