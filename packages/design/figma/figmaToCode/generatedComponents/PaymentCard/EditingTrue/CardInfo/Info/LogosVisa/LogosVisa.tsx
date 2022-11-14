import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function LogosVisa() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '53px', height: '16.93px' }}
        viewBox='0 0 53 16.931640625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='LogosVisa'
      sx={{
        display: 'grid',
        width: '53px',
        height: '17px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
