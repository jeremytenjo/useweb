import React from 'react'
import Box from '@useweb/ui/Box'

import Left from './Left/Left'
import Right from './Right/Right'

export default function Lesson() {
  return (
    <Wrapper>
      <Left />
      <Right />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Lesson'
      sx={{
        display: 'grid',
        width: '318.19px',
        height: '22px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
      }}
    >
      {children}
    </Box>
  )
}
