import React from 'react'
import Box from '@useweb/ui/Box'

import GameDetails from './GameDetails/GameDetails'
import CourseContentrn from './CourseContentrn/CourseContentrn'

export default function GameInfo() {
  return (
    <Wrapper>
      <GameDetails />
      <CourseContentrn />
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
        height: '464px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
