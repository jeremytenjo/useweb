import React from 'react'
import Box from '@useweb/ui/Box'

import Frame2048 from './containers/Frame2048/Frame2048'
import Frame2049 from './containers/Frame2049/Frame2049'
import Frame2050 from './containers/Frame2050/Frame2050'

export default function Frame2061() {
  return (
    <Wrapper>
      <Frame2048 />
      <Frame2049 />
      <Frame2050 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame2061'
      sx={{
        display: 'grid',
        width: '1200.78px',
        height: '440.04px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '80px',
      }}
    >
      {children}
    </Box>
  )
}
