import React from 'react'
import Box from '@useweb/ui/Box'

import PaymentAndBilling from './PaymentAndBilling/PaymentAndBilling'
import Invoices from './Invoices/Invoices'

export default function TabContent() {
  return (
    <Wrapper>
      <PaymentAndBilling />
      <Invoices />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TabContent'
      sx={{
        display: 'grid',
        width: '100%',
        height: '914px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '40px',
        paddingBottom: '0px',
        paddingTop: '0px',
      }}
    >
      {children}
    </Box>
  )
}
