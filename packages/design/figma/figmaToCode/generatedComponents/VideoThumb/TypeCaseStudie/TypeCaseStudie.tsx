import React from 'react'
import Box from '@useweb/ui/Box'

import Thumb from './Thumb/Thumb'

export default function TypeCaseStudie() {
  return (
    <Wrapper>
      <Thumb />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TypeCaseStudie'
      sx={{
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '15px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
