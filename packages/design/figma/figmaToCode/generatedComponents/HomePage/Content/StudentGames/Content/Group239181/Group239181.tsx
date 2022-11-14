import React from 'react'
import Box from '@useweb/ui/Box'

import Group2060 from './Group2060/Group2060'

export default function Group239181() {
  return (
    <Wrapper>
      <Group2060 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group239181'
      sx={{
        display: 'grid',
        width: '660px',
        height: '147px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
