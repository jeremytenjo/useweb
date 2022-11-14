import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import InvoiceTable from './InvoiceTable/InvoiceTable'

export default function Invoices() {
  return (
    <Wrapper>
      <Header />
      <InvoiceTable />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Invoices'
      sx={{
        display: 'grid',
        width: '100%',
        height: '350px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '40px',
      }}
    >
      {children}
    </Box>
  )
}
