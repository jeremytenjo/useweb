import React from 'react'
import Box from '@useweb/ui/Box'

import GameDetails from './GameDetails/GameDetails'

export default function GameInfo() {
  return (
    <Wrapper>
      <GameDetails />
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
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
