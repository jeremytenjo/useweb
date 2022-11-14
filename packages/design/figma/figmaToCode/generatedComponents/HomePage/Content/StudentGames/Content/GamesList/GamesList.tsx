import React from 'react'
import Box from '@useweb/ui/Box'

import GameThumb from './GameThumb/GameThumb'
import GameThumb1 from './GameThumb/GameThumb'
import GameThumb2 from './GameThumb/GameThumb'
import GameThumb3 from './GameThumb/GameThumb'
import GameThumb4 from './GameThumb/GameThumb'

export default function GamesList() {
  return (
    <Wrapper>
      <GameThumb />
      <GameThumb1 />
      <GameThumb2 />
      <GameThumb3 />
      <GameThumb4 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GamesList'
      sx={{
        display: 'grid',
        width: '705px',
        height: '185px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
