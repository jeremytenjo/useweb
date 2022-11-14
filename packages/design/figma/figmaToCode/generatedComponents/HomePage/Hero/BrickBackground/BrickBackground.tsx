import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackgroundIcon from './BrickBackground/BrickBackground'

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon
        sx={{ width: '1920px', height: '705px' }}
        viewBox='0 0 1920 705'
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
        width: '1920px',
        height: '705px',
        background:
          'linear-gradient(0deg, rgba(0, 51, 98, 1) 0%, rgba(0, 47, 118, 1) 100%)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
