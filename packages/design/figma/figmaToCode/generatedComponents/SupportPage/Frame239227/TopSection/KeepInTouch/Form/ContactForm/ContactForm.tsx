import React from 'react'
import Box from '@useweb/ui/Box'

import TextField from './TextField/TextField'

export default function ContactForm() {
  return (
    <Wrapper>
      <TextField />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContactForm'
      sx={{
        display: 'grid',
        width: '734px',
        height: '212px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
      }}
    >
      {children}
    </Box>
  )
}
