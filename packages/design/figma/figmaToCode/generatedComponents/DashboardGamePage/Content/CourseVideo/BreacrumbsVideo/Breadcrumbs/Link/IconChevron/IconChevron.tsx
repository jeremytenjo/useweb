import React from 'react'
import Box from '@useweb/ui/Box'

import IconChevronIcon from './IconChevron/IconChevron'

export default function IconChevron() {
  return (
    <Wrapper>
      <IconChevronIcon
        sx={{ width: '5.38px', height: '9px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 5.37646484375 9'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconChevron'
      sx={{
        display: 'grid',
        width: '5.61px',
        height: '9px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
