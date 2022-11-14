import React from 'react'
import Box from '@useweb/ui/Box'

import VectorIcon from './Vector/Vector'

export default function IconArrowNextPrev() {
  return (
    <Wrapper>
      <VectorIcon sx={{ width: '5px', height: '8px' }} viewBox='0 0 5 8' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IconArrowNextPrev'
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        borderRadius: '46.493988037109375px',
        backgroundColor: 'rgba(255, 255, 255, 1)',
      }}
    >
      {children}
    </Box>
  )
}
