import React from 'react'
import Box from '@useweb/ui/Box'

import TickCircle from './containers/TickCircle/TickCircle'

export default function VuesaxBoldTickCircle() {
  return (
    <Wrapper>
      <TickCircle />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VuesaxBoldTickCircle'
      sx={{
        display: 'grid',
        width: '13.33px',
        height: '13.33px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
