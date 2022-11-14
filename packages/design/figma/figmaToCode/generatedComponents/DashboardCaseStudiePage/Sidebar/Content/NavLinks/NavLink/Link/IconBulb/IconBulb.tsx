import React from 'react'
import Box from '@useweb/ui/Box'

import IconBulbIcon from './IconBulb/IconBulb'

export default function IconBulb() {
  return (
    <Wrapper>
      <IconBulbIcon
        sx={{ width: '16.51px', height: '24px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 16.50665283203125 24'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconBulb'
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
