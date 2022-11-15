import React from 'react'
import Box from '@useweb/ui/Box'

export default function Gift() {
  return (
    <Wrapper>
      <VectorIcon />
      <VectorIcon1 />
      <VectorIcon2 />
      <VectorIcon3 />
      <VectorIcon4 />
      <VectorIcon5 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Gift'
      sx={{
        display: 'grid',
        width: '12px',
        height: '12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
