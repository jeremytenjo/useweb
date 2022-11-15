import React from 'react'
import Box from '@useweb/ui/Box'

import Label103755 from './containers/Label103755/Label103755'

export default function Blue1666() {
  return (
    <Wrapper>
      <Swatch103755 />
      <Label103755 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue1666'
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

const Swatch103755 = () => {
  return (
    <Box
      data-id='Swatch103755'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(16, 55, 85, 1)',
        backgroundColor: 'rgba(16, 55, 85, 1)',
      }}
    >
      Swatch103755
    </Box>
  )
}
