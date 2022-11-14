import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackgroundIcon from './BrickBackground/BrickBackground'

export default function BrickBackground() {
  return (
    <Wrapper>
      <BrickBackgroundIcon
        sx={{ width: '1375px', height: '707px' }}
        viewBox='0 0 1375 707'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='BrickBackground'
      sx={{
        display: 'grid',
        width: '1375px',
        height: '707px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        color: 'rgba(116, 93, 93, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
