import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconLogout() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '16.11px',
          height: '15.16px',
          borderColor: 'rgba(255, 255, 255, 1)',
          borderWidth: '2px',
        }}
        viewBox='0 0 16.10546875 15.15771484375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconLogout'
      sx={{ color: 'rgba(255, 255, 255, 1)', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
