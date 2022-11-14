import React from 'react'
import Box from '@useweb/ui/Box'

import Tile from './Tile/Tile'
import CourseContent from './CourseContent/CourseContent'

export default function Games() {
  return (
    <Wrapper>
      <Tile />
      <CourseContent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Games'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1192px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
