import React from 'react'
import Box from '@useweb/ui/Box'

import SizeDesktop from './SizeDesktop/SizeDesktop'

export default function AddCardForm() {
  return (
    <Wrapper>
      <SizeDesktop />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AddCardForm'
      sx={{
        borderColor: 'rgba(151, 71, 255, 1)',
        borderWidth: '1px',
        borderRadius: '5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
