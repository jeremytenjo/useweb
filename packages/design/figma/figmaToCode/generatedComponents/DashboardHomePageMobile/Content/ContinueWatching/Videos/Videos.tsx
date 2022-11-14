import React from 'react'
import Box from '@useweb/ui/Box'

import Video from './Video/Video'

export default function Videos() {
  return (
    <Wrapper>
      <Video />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Videos'
      sx={{
        display: 'grid',
        width: '320px',
        height: '166px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
