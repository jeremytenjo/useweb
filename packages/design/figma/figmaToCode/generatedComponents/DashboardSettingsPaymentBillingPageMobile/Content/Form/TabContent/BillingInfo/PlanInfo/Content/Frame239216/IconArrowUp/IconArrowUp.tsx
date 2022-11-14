import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconArrowUp() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '18px',
          height: '18px',
          borderColor: 'rgba(0, 169, 88, 1)',
          borderWidth: '1.5px',
        }}
        viewBox='0 0 18 18'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconArrowUp'
      sx={{
        display: 'grid',
        width: '9px',
        height: '9px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
