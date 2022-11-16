import React from 'react'
import Box from '@useweb/ui/Box'

import VuesaxLinearEye0 from './containers/VuesaxLinearEye/VuesaxLinearEye'

export default function VuesaxLinearEye() {
  return (
    <Wrapper>
      <VuesaxLinearEye0 />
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
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
