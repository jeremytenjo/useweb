import React from 'react'
import Box from '@useweb/ui/Box'

import ExpiryDate from './ExpiryDate/ExpiryDate'
import TextField from './TextField/TextField'

export default function CardExpityrCcv() {
  return (
    <Wrapper>
      <ExpiryDate />
      <TextField />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CardExpityrCcv'
      sx={{
        display: 'grid',
        width: '344px',
        height: '73px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        justifyContent: 'space-between',
      }}
    >
      {children}
    </Box>
  )
}
