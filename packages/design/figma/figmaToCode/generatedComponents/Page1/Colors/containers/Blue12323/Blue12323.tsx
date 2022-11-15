import React from 'react'
import Box from '@useweb/ui/Box'

import Label0b273d from './containers/Label0b273d/Label0b273d'

export default function Blue12323() {
  return (
    <Wrapper>
      <Swatch0b273d />
      <Label0b273d />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue12323'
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

const Swatch0b273d = () => {
  return (
    <Box
      data-id='Swatch0b273d'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(11, 39, 61, 1)',
        backgroundColor: 'rgba(11, 39, 61, 1)',
      }}
    >
      Swatch0b273d
    </Box>
  )
}
