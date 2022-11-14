import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconInstagram() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '29.31px', height: '29.31px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 29.31298828125 29.3125'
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
        width: '29.31px',
        height: '29.31px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
