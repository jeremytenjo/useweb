import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconCash() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '10.18px', height: '18px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 10.18017578125 18'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconCash'
      sx={{ color: 'rgba(255, 255, 255, 1)', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
