import React from 'react'
import Box from '@useweb/ui/Box'

import LabelFfffff from './containers/LabelFfffff/LabelFfffff'

export default function Blue1() {
  return (
    <Wrapper>
      <SwatchFfffff />
      <LabelFfffff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue1'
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

const SwatchFfffff = () => {
  return (
    <Box
      data-id='SwatchFfffff'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
      }}
    >
      SwatchFfffff
    </Box>
  )
}
