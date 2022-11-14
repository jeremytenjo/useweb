import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function FillSystemCheckDoubleFill() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '17.87px', height: '9.81px', color: 'rgba(154, 252, 205, 1)' }}
        viewBox='0 0 17.87451171875 9.814178466796875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FillSystemCheckDoubleFill'
      sx={{
        display: 'grid',
        width: '25.65px',
        height: '25.65px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
