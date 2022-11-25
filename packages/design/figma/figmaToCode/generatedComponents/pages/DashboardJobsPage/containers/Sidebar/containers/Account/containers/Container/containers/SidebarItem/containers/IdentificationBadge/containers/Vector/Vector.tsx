import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../../../../../icons/Vector/Vector'

export default function Vector() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '13.75px', height: '16.25px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 13.75 16.25'
      />
      <VectorIcon1
        sx={{ width: '13.75px', height: '16.25px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 13.75 16.25'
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
