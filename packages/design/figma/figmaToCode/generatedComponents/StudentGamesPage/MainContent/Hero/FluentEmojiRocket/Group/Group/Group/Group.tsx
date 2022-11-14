import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function Group() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '18.51px', height: '16.18px' }}
        viewBox='0 0 18.5057373046875 16.1849365234375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group'
      sx={{
        display: 'grid',
        width: '18.51px',
        height: '16.18px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
