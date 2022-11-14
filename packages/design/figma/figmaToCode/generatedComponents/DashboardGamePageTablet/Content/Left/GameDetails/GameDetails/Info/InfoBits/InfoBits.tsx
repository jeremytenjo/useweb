import React from 'react'
import Box from '@useweb/ui/Box'

import CourseContentrn from './CourseContentrn/CourseContentrn'
import InfoPoints from './InfoPoints/InfoPoints'

export default function InfoBits() {
  return (
    <Wrapper>
      <CourseContentrn />
      <InfoPoints />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='InfoBits'
      sx={{
        display: 'grid',
        width: '100%',
        height: '114px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        justifyContent: 'space-between',
      }}
    >
      {children}
    </Box>
  )
}
