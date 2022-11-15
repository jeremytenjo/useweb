import React from 'react'
import Box from '@useweb/ui/Box'

import Label86caff from './containers/Label86caff/Label86caff'

export default function Blue6() {
  return (
    <Wrapper>
      <Swatch86caff />
      <Label86caff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue6'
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

const Swatch86caff = () => {
  return (
    <Box
      data-id='Swatch86caff'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(134, 202, 255, 1)',
        backgroundColor: 'rgba(134, 202, 255, 1)',
      }}
    >
      Swatch86caff
    </Box>
  )
}
