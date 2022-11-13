import React from 'react'
import Box from '@useweb/ui/Box'

import ImageIcon from './Image/Image'

export default function Frame239195() {
  return (
    <Wrapper>
      <ImageIcon
        sx={{
          width: '172.14px',
          height: '172.14px',
          color: 'rgba(245, 245, 245, 1)',
          borderRadius: '4.485788345336914px',
        }}
        viewBox='0 0 172.14208984375 172.14208984375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239195'
      sx={{
        display: 'grid',
        width: '173px',
        height: '173px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
