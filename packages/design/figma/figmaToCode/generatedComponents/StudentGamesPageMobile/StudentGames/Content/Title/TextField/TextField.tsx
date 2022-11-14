import React from 'react'
import Box from '@useweb/ui/Box'

import Frame47735 from './Frame47735/Frame47735'

export default function TextField() {
  return (
    <Wrapper>
      <Frame47735 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TextField'
      sx={{
        display: 'grid',
        width: '318px',
        height: '41px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
