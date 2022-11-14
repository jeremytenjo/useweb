import React from 'react'
import Box from '@useweb/ui/Box'

import Group0 from './Group/Group'

export default function Group() {
  return (
    <Wrapper>
      <Group0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group'
      sx={{
        display: 'grid',
        width: '79.06px',
        height: '80.2px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
