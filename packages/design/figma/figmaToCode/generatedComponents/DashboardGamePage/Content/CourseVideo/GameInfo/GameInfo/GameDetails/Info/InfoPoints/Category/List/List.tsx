import React from 'react'
import Box from '@useweb/ui/Box'

import LessnEck from './LessnEck/LessnEck'

export default function List() {
  return (
    <Wrapper>
      <LessnEck />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='List'
      sx={{
        display: 'grid',
        width: '72px',
        height: '25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
