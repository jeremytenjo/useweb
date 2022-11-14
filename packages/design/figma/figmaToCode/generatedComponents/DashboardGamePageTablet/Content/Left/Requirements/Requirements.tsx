import React from 'react'
import Box from '@useweb/ui/Box'

import CourseContentrn from './CourseContentrn/CourseContentrn'

export default function Requirements() {
  return (
    <Wrapper>
      <CourseContentrn />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Requirements'
      sx={{
        display: 'grid',
        width: '393px',
        height: '134px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '28px',
      }}
    >
      {children}
    </Box>
  )
}
