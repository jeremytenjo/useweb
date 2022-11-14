import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239203 from './Frame239203/Frame239203'
import Frame239204 from './Frame239204/Frame239204'

export default function Fields() {
  return (
    <Wrapper>
      <Frame239203 />
      <Frame239204 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Fields'
      sx={{
        display: 'grid',
        width: '100%',
        height: '41px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '12px',
      }}
    >
      {children}
    </Box>
  )
}
