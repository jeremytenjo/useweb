import React from 'react'
import Box from '@useweb/ui/Box'

import CourseVideo from './CourseVideo/CourseVideo'
import CourseContent from './CourseContent/CourseContent'

export default function Content() {
  return (
    <Wrapper>
      <CourseVideo />
      <CourseContent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1096px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '40px',
        paddingLeft: '40px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
