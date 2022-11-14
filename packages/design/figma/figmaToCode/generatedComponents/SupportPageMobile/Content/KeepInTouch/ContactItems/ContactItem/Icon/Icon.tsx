import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function Icon() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '20.83px', height: '18.75px', color: 'rgba(24, 45, 153, 1)' }}
        viewBox='0 0 20.83349609375 18.75'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Icon'
      sx={{
        display: 'grid',
        width: '50px',
        height: '50px',
        color: 'rgba(230, 240, 254, 1)',
        backgroundColor: 'rgba(230, 240, 254, 1)',
        borderRadius: '29.464506149291992px',
      }}
    >
      {children}
    </Box>
  )
}
