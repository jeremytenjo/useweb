import React from 'react'
import Box from '@useweb/ui/Box'

import EditingFalse from './EditingFalse/EditingFalse'
import EditingTrue from './EditingTrue/EditingTrue'

export default function PaymentCard() {
  return (
    <Wrapper>
      <EditingFalse />
      <EditingTrue />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PaymentCard'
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
