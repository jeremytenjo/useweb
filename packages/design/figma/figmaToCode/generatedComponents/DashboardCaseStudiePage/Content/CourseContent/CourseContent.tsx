import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'

export default function CourseContent() {
  return (
    <Wrapper>
      <Header />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CourseContent'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1185px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
      }}
    >
      {children}
    </Box>
  )
}
