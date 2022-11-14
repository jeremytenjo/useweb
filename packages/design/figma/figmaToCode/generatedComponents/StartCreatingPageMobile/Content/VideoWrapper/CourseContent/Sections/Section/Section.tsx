import React from 'react'
import Box from '@useweb/ui/Box'

import Lessnos from './Lessnos/Lessnos'

export default function Section() {
  return (
    <Wrapper>
      <Lessnos />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Section'
      sx={{
        display: 'grid',
        width: '100%',
        height: '372.68px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '8.41772174835205px',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
