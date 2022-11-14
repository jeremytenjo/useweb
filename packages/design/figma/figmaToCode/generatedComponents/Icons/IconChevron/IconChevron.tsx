import React from 'react'
import Box from '@useweb/ui/Box'

import IconChevronIcon from './IconChevron/IconChevron'

export default function IconChevron() {
  return (
    <Wrapper>
      <IconChevronIcon
        sx={{ width: '13.74px', height: '23px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 13.73974609375 23'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconChevron'
      sx={{ color: 'rgba(255, 255, 255, 1)', backgroundColor: 'rgba(0, 0, 0, 0)' }}
    >
      {children}
    </Box>
  )
}
