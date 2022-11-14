import React from 'react'
import Box from '@useweb/ui/Box'

import TextField from './TextField/TextField'

export default function ExpiryDate() {
  return (
    <Wrapper>
      <TextField />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ExpiryDate'
      sx={{
        display: 'grid',
        width: '154px',
        height: '73px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
