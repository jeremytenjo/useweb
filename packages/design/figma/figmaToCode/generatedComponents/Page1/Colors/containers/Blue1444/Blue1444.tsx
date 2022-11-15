import React from 'react'
import Box from '@useweb/ui/Box'

import Label2a87ce from './containers/Label2a87ce/Label2a87ce'

export default function Blue1444() {
  return (
    <Wrapper>
      <Swatch2a87ce />
      <Label2a87ce />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue1444'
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

const Swatch2a87ce = () => {
  return (
    <Box
      data-id='Swatch2a87ce'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(42, 135, 206, 1)',
        backgroundColor: 'rgba(42, 135, 206, 1)',
      }}
    >
      Swatch2a87ce
    </Box>
  )
}
