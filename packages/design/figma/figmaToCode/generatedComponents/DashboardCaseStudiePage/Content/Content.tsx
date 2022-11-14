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
        width: '1653px',
        height: '1225px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '30px',
        paddingLeft: '40px',
        paddingRight: '20px',
        paddingTop: '40px',
      }}
    >
      {children}
    </Box>
  )
}
