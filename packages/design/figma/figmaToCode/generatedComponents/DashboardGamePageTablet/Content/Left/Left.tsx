import React from 'react'
import Box from '@useweb/ui/Box'

import GameDetails from './GameDetails/GameDetails'
import CourseContentrn from './CourseContentrn/CourseContentrn'
import Requirements from './Requirements/Requirements'

export default function Left() {
  return (
    <Wrapper>
      <GameDetails />
      <CourseContentrn />
      <Requirements />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Left'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1484px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
