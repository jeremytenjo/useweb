import React from 'react'
import Box from '@useweb/ui/Box'

import Lesson from './Lesson/Lesson'
import Lesson1 from './Lesson/Lesson'
import Lesson2 from './Lesson/Lesson'
import Lesson3 from './Lesson/Lesson'
import Lesson4 from './Lesson/Lesson'
import Lesson5 from './Lesson/Lesson'
import Lesson6 from './Lesson/Lesson'

export default function Lessnos() {
  return (
    <Wrapper>
      <Lesson />
      <Lesson1 />
      <Lesson2 />
      <Lesson3 />
      <Lesson4 />
      <Lesson5 />
      <Lesson6 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Lessnos'
      sx={{
        display: 'grid',
        width: '100%',
        height: '372.68px',
        color: 'rgba(0, 60, 115, 1)',
        backgroundColor: 'rgba(0, 60, 115, 1)',
        borderRadius: '8.41772174835205px',
        gridAutoFlow: 'row',
        gridGap: '16.8354434967041px',
        paddingLeft: '16.8354434967041px',
        paddingRight: '16.8354434967041px',
        paddingTop: '16.8354434967041px',
        paddingBottom: '16.8354434967041px',
      }}
    >
      {children}
    </Box>
  )
}
