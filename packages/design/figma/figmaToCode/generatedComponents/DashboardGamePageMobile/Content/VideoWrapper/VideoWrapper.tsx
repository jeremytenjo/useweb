import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Video from './Video/Video'
import CourseContent from './CourseContent/CourseContent'

export default function VideoWrapper() {
  return (
    <Wrapper>
      <Header />
      <Video />
      <CourseContent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VideoWrapper'
      sx={{
        display: 'grid',
        width: '100%',
        height: '780.19px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
