import React from 'react'
import Box from '@useweb/ui/Box'

import LabelD7edff from './containers/LabelD7edff/LabelD7edff'

export default function Blue3() {
  return (
    <Wrapper>
      <SwatchD7edff />
      <LabelD7edff />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Blue3'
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

const SwatchD7edff = () => {
  return (
    <Box
      data-id='SwatchD7edff'
      sx={{
        width: '300px',
        height: '50px',
        color: 'rgba(215, 237, 255, 1)',
        backgroundColor: 'rgba(215, 237, 255, 1)',
      }}
    >
      SwatchD7edff
    </Box>
  )
}
