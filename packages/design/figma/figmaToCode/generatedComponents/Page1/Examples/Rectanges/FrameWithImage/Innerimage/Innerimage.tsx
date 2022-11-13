import React from 'react'
import Box from '@useweb/ui/Box'

export default function Innerimage() {
  return <Wrapper>innerimage</Wrapper>
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Innerimage'
      sx={{ width: '172.14px', height: '172.14px', borderRadius: '4.485788345336914px' }}
    >
      {children}
    </Box>
  )
}
