import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function Icon() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '25px', height: '22.5px', color: 'rgba(24, 45, 153, 1)' }}
        viewBox='0 0 25 22.5'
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
        width: '60px',
        height: '60px',
        color: 'rgba(230, 240, 254, 1)',
        backgroundColor: 'rgba(230, 240, 254, 1)',
        borderRadius: '42px',
      }}
    >
      {children}
    </Box>
  )
}
