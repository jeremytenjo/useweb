import React from 'react'
import Box from '@useweb/ui/Box'

import CourseContentrn from './CourseContentrn/CourseContentrn'

export default function InfoBits() {
  return (
    <Wrapper>
      <CourseContentrn />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='InfoBits'
      sx={{
        display: 'grid',
        width: '182px',
        height: '114px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
