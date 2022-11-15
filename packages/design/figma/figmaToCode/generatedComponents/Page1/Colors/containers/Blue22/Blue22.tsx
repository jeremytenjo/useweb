import React from 'react'
import Box from '@useweb/ui/Box'

import Label35a7ff from './containers/Label35a7ff/Label35a7ff'

export default function Blue22() {
  return (
    <Wrapper>
      <Swatch35a7ff />
      <Label35a7ff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue22'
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

const Swatch35a7ff = () => {
  return (
    <Box
      data-id='Swatch35a7ff'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(53, 167, 255, 1)',
        backgroundColor: 'rgba(53, 167, 255, 1)',
      }}
    >
      Swatch35a7ff
    </Box>
  )
}
