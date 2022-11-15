import React from 'react'
import Box from '@useweb/ui/Box'

import LabelAedcff from './containers/LabelAedcff/LabelAedcff'

export default function Blue5() {
  return (
    <Wrapper>
      <SwatchAedcff />
      <LabelAedcff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue5'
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

const SwatchAedcff = () => {
  return (
    <Box
      data-id='SwatchAedcff'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(174, 220, 255, 1)',
        backgroundColor: 'rgba(174, 220, 255, 1)',
      }}
    >
      SwatchAedcff
    </Box>
  )
}
