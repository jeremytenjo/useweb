import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconLeaderboard() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '20px', height: '20px', color: 'rgba(245, 245, 245, 1)' }}
        viewBox='0 0 19.99951171875 20.000244140625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconLeaderboard'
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
