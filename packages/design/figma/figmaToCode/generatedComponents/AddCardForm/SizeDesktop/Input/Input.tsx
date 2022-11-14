import React from 'react'
import Box from '@useweb/ui/Box'

import TextField from './TextField/TextField'
import TextField1 from './TextField/TextField'
import CardExpityrCcv from './CardExpityrCcv/CardExpityrCcv'

export default function Input() {
  return (
    <Wrapper>
      <TextField />
      <TextField1 />
      <CardExpityrCcv />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Input'
      sx={{
        display: 'grid',
        width: '344px',
        height: '272px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
      }}
    >
      {children}
    </Box>
  )
}
