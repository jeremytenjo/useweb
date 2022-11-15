import React from 'react'
import Box from '@useweb/ui/Box'

import Label20679e from './containers/Label20679e/Label20679e'

export default function Blue14443() {
  return (
    <Wrapper>
      <Swatch20679e />
      <Label20679e />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue14443'
      sx={{
        display: 'grid',
        width: '300px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Swatch20679e = () => {
  return (
    <Box
      data-id='Swatch20679e'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(32, 103, 158, 1)',
        backgroundColor: 'rgba(32, 103, 158, 1)',
      }}
    >
      Swatch20679e
    </Box>
  )
}
