import React from 'react'
import Box from '@useweb/ui/Box'

import GameInfo0 from './GameInfo/GameInfo'

export default function GameInfo() {
  return (
    <Wrapper>
      <GameInfo0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GameInfo'
      sx={{
        display: 'grid',
        width: '100%',
        height: '344.54px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
      }}
    >
      {children}
    </Box>
  )
}
