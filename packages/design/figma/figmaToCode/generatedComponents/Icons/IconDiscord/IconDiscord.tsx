import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconDiscord() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '15.75px', height: '18px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 15.75 18'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconDiscord'
      sx={{ color: 'rgba(255, 255, 255, 1)', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
