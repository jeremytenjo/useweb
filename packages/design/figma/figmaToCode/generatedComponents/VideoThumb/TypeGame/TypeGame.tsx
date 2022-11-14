import React from 'react'
import Box from '@useweb/ui/Box'

import Thumb from './Thumb/Thumb'
import CourseInfo from './CourseInfo/CourseInfo'

export default function TypeGame() {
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
      data-id='TypeGame'
      sx={{
        color: 'rgba(0, 17, 38, 1)',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 17, 38, 1)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
