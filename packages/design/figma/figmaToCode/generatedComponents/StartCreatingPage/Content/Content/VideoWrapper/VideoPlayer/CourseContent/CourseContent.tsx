import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Sections from './Sections/Sections'

export default function CourseContent() {
  return (
    <Wrapper>
      <Header />
      <Sections />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CourseContent'
      sx={{
        display: 'grid',
        width: '418px',
        height: '474px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
      }}
    >
      {children}
    </Box>
  )
}
