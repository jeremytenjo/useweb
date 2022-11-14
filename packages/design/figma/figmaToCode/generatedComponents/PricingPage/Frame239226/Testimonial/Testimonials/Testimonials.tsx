import React from 'react'
import Box from '@useweb/ui/Box'

import Frame192 from './Frame192/Frame192'
import TestCont from './TestCont/TestCont'
import Button from './Button/Button'

export default function Testimonials() {
  return (
    <Wrapper>
      <Frame192 />
      <TestCont />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Testimonials'
      sx={{
        display: 'grid',
        width: '1331.93px',
        height: '706px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '86px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
