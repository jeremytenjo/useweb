import React from 'react'
import Box from '@useweb/ui/Box'

import Inner from './Inner/Inner'

export default function PublicHeaderDesktop() {
  return (
    <Wrapper>
      <Inner />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PublicHeaderDesktop'
      sx={{
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '-178px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
