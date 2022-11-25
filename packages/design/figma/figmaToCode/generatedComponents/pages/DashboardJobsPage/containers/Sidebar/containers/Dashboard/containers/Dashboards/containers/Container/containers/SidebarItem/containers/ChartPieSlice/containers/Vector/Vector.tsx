import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../../../../../../../icons/Vector/Vector'

export default function Vector() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '6.25px', height: '9.7px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 6.25 9.6953125'
      />
      <VectorIcon1
        sx={{ width: '6.25px', height: '9.7px', color: 'rgba(0, 0, 0, 1)' }}
        viewBox='0 0 6.25 9.6953125'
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
