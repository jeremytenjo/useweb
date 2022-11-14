import React from 'react'
import Box from '@useweb/ui/Box'

import IconHomeIcon from './IconHome/IconHome'

export default function IconHome() {
  return (
    <Wrapper>
      <IconHomeIcon
        sx={{ width: '18px', height: '18px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 18 18.00048828125'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconHome'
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
