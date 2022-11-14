import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Video from './Video/Video'
import ActionButtons from './ActionButtons/ActionButtons'
import CourseContent from './CourseContent/CourseContent'

export default function VideoWrapper() {
  return (
    <Wrapper>
      <Header />
      <Video />
      <ActionButtons />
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
        width: '358px',
        height: '783.87px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '20px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
