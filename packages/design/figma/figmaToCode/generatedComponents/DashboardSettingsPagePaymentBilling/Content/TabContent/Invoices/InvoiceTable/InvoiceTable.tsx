import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Header1 from './Header/Header'

export default function InvoiceTable() {
  return (
    <Wrapper>
      <Header />
      <Header1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='InvoiceTable'
      sx={{
        display: 'grid',
        width: '385px',
        height: '250px',
        color: 'rgba(0, 60, 115, 1)',
        backgroundColor: 'rgba(0, 60, 115, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
