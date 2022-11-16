import React from 'react'
import Box from '@useweb/ui/Box'

import Eye from './containers/Eye/Eye'

export default function VuesaxLinearEye() {
  return (
    <Wrapper>
      <Eye />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VuesaxLinearEye'
      sx={{
        display: 'grid',
        width: '16px',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
