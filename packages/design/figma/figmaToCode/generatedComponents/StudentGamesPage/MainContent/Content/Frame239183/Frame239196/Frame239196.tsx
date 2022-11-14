import React from 'react'
import Box from '@useweb/ui/Box'

import GameThumb from './GameThumb/GameThumb'
import GameThumb1 from './GameThumb/GameThumb'
import GameThumb2 from './GameThumb/GameThumb'
import GameThumb3 from './GameThumb/GameThumb'
import GameThumb4 from './GameThumb/GameThumb'

export default function Frame239196() {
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
      data-id='Frame239196'
      sx={{
        display: 'grid',
        width: '1257px',
        height: '340.61px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '53px',
      }}
    >
      {children}
    </Box>
  )
}
