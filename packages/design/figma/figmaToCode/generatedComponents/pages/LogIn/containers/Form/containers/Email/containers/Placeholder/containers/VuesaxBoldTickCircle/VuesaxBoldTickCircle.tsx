import React from 'react'
import Box from '@useweb/ui/Box'

import VuesaxBoldTickCircle0 from './containers/VuesaxBoldTickCircle/VuesaxBoldTickCircle'

export default function VuesaxBoldTickCircle() {
  return (
    <Wrapper>
      <VuesaxBoldTickCircle0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VuesaxBoldTickCircle'
      sx={{
        display: 'grid',
        width: '16px',
        height: '16px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
