import React from 'react'
import Box from '@useweb/ui/Box'

import BreacrumbsVideo from './BreacrumbsVideo/BreacrumbsVideo'
import GameInfo from './GameInfo/GameInfo'

export default function CourseVideo() {
  return (
    <Wrapper>
      <BreacrumbsVideo />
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
