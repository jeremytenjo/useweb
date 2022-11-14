import React from 'react'
import Box from '@useweb/ui/Box'

import GameDetails from './GameDetails/GameDetails'

export default function BreacrumbsVideo() {
  return (
    <Wrapper>
      <GameDetails />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='BreacrumbsVideo'
      sx={{
        display: 'grid',
        width: '895px',
        height: '640px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
