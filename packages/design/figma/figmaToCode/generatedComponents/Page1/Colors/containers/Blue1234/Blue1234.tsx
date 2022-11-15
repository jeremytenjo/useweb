import React from 'react'
import Box from '@useweb/ui/Box'

import Label15476d from './containers/Label15476d/Label15476d'

export default function Blue1234() {
  return (
    <Wrapper>
      <Swatch15476d />
      <Label15476d />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue1234'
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

const Swatch15476d = () => {
  return (
    <Box
      data-id='Swatch15476d'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(21, 71, 109, 1)',
        backgroundColor: 'rgba(21, 71, 109, 1)',
      }}
    >
      Swatch15476d
    </Box>
  )
}
