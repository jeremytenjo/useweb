import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconLogout() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{
          width: '17.89px',
          height: '17.78px',
          borderColor: 'rgba(255, 255, 255, 1)',
          borderWidth: '2px',
        }}
        viewBox='0 0 17.894287109375 17.778076171875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconLogout'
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
