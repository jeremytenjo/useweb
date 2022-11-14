import React from 'react'
import Box from '@useweb/ui/Box'

import VideoWrapper from './VideoWrapper/VideoWrapper'
import CourseContent from './CourseContent/CourseContent'

export default function VideoPlayer() {
  return (
    <Wrapper>
      <VideoWrapper />
      <CourseContent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VideoPlayer'
      sx={{
        display: 'grid',
        width: '1343px',
        height: '630px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
