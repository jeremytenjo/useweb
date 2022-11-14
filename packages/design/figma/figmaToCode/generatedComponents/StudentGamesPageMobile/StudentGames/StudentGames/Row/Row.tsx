import React from 'react'
import Box from '@useweb/ui/Box'

import GameThumb from './GameThumb/GameThumb'
import GameThumb1 from './GameThumb/GameThumb'

export default function Row() {
  return (
    <Wrapper>
      <GameThumb />
      <GameThumb1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Row'
      sx={{
        display: 'grid',
        width: '320px',
        height: '315px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
