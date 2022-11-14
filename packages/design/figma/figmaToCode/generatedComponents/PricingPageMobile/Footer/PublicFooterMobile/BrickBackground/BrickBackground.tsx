import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackgroundIcon from './BrickBackground/BrickBackground'

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon
        sx={{ width: '1847px', height: '955px' }}
        viewBox='0 0 1847 955'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='BrickBackground'
      sx={{
        display: 'grid',
        width: '1847px',
        height: '955px',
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
