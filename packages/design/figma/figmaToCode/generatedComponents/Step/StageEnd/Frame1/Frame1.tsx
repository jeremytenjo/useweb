import React from 'react'
import Box from '@useweb/ui/Box'

import Group2 from './Group2/Group2'

export default function Frame1() {
  return (
    <Wrapper>
      <Group2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame1'
      sx={{
        display: 'grid',
        width: '32px',
        height: '32px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
