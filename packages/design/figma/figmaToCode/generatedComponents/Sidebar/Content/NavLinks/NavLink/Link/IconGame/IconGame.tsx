import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconGame() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '19.36px',
          height: '13.22px',
          borderColor: 'rgba(255, 255, 255, 1)',
          borderWidth: '2px',
        }}
        viewBox='0 0 19.360107421875 13.222412109375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconGame'
      sx={{
        display: 'grid',
        width: '20px',
        height: '20px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
