import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239203 from './Frame239203/Frame239203'

export default function TextField() {
  return (
    <Wrapper>
      <Frame239203 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TextField'
      sx={{
        display: 'grid',
        width: '321px',
        height: '35px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '12px',
      }}
    >
      {children}
    </Box>
  )
}
