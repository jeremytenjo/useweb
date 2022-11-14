import React from 'react'
import Box from '@useweb/ui/Box'

import DropdownWrapper from './DropdownWrapper/DropdownWrapper'

export default function OpenFalse() {
  return (
    <Wrapper>
      <DropdownWrapper />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='OpenFalse'
      sx={{ backgroundColor: 'rgba(0, 0, 0, 0)', gridAutoFlow: 'row', gridGap: '10px' }}
    >
      {children}
    </Box>
  )
}
