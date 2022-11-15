import React from 'react'
import Box from '@useweb/ui/Box'

import Label051724 from './containers/Label051724/Label051724'

export default function Blue1555() {
  return (
    <Wrapper>
      <Swatch051724 />
      <Label051724 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue1555'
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

const Swatch051724 = () => {
  return (
    <Box
      data-id='Swatch051724'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(5, 23, 36, 1)',
        backgroundColor: 'rgba(5, 23, 36, 1)',
      }}
    >
      Swatch051724
    </Box>
  )
}
