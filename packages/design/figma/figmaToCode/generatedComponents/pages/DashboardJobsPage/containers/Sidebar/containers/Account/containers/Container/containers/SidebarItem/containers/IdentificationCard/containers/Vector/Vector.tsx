import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../../../../../icons/Vector/Vector'

export default function Vector() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '16.25px', height: '13.75px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 16.25 13.75'
      />
      <VectorIcon1
        sx={{ width: '16.25px', height: '13.75px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 16.25 13.75'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box data-id='Vector' sx={{ color: 'rgba(28, 28, 28, 1)' }}>
      {children}
    </Box>
  )
}
