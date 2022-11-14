import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackground from './BrickBackground/BrickBackground'

export default function BrickBackgroundWithColor() {
  return (
    <Wrapper>
      <BrickBackground />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='BrickBackgroundWithColor'
      sx={{
        display: 'grid',
        width: '1619px',
        height: '837px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
