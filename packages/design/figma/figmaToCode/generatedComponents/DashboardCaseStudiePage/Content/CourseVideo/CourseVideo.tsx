import React from 'react'
import Box from '@useweb/ui/Box'

import GameDetails from './GameDetails/GameDetails'
import GameInfo from './GameInfo/GameInfo'

export default function CourseVideo() {
  return (
    <Wrapper>
      <GameDetails />
      <GameInfo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CourseVideo'
      sx={{
        display: 'grid',
        width: '895px',
        height: '1102px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
