import React from 'react'
import Box from '@useweb/ui/Box'

import Label00070c from './containers/Label00070c/Label00070c'

export default function Blue1999() {
  return (
    <Wrapper>
      <Swatch00070c />
      <Label00070c />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue1999'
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

const Swatch00070c = () => {
  return (
    <Box
      data-id='Swatch00070c'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(0, 7, 12, 1)',
        backgroundColor: 'rgba(0, 7, 12, 1)',
      }}
    >
      Swatch00070c
    </Box>
  )
}
