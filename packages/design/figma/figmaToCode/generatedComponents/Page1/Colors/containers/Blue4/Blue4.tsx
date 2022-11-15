import React from 'react'
import Box from '@useweb/ui/Box'

import LabelC2e5ff from './containers/LabelC2e5ff/LabelC2e5ff'

export default function Blue4() {
  return (
    <Wrapper>
      <SwatchC2e5ff />
      <LabelC2e5ff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue4'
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

const SwatchC2e5ff = () => {
  return (
    <Box
      data-id='SwatchC2e5ff'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(194, 229, 255, 1)',
        backgroundColor: 'rgba(194, 229, 255, 1)',
      }}
    >
      SwatchC2e5ff
    </Box>
  )
}
