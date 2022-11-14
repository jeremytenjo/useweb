import React from 'react'
import Box from '@useweb/ui/Box'

import Thumb from './Thumb/Thumb'
import CourseInfo from './CourseInfo/CourseInfo'

export default function VideoThumb() {
  return (
    <Wrapper>
      <Thumb />
      <CourseInfo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VideoThumb'
      sx={{
        display: 'grid',
        width: '301.18px',
        height: '263.53px',
        color: 'rgba(0, 17, 38, 1)',
        backgroundColor: 'rgba(0, 17, 38, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
