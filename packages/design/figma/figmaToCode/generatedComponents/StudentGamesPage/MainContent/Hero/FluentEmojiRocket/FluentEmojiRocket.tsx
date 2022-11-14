import React from 'react'
import Box from '@useweb/ui/Box'

import Group from './Group/Group'

export default function FluentEmojiRocket() {
  return (
    <Wrapper>
      <Group />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FluentEmojiRocket'
      sx={{
        display: 'grid',
        width: '92.03px',
        height: '92.03px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
