import React from 'react'
import Box from '@useweb/ui/Box'

import Label5db9ff from './containers/Label5db9ff/Label5db9ff'

export default function Blue7() {
  return (
    <Wrapper>
      <Swatch5db9ff />
      <Label5db9ff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue7'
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

const Swatch5db9ff = () => {
  return (
    <Box
      data-id='Swatch5db9ff'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(93, 185, 255, 1)',
        backgroundColor: 'rgba(93, 185, 255, 1)',
      }}
    >
      Swatch5db9ff
    </Box>
  )
}
