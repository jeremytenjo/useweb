import React from 'react'
import Box from '@useweb/ui/Box'

import Group from './Group/Group'

export default function Icon() {
  return (
    <Wrapper>
      <Group />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Icon'
      sx={{
        display: 'grid',
        width: '18px',
        height: '18px',
        color: 'rgba(114, 87, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
