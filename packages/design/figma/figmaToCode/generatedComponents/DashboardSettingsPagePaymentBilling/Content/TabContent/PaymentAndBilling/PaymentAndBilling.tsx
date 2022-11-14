import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import BillingInfo from './BillingInfo/BillingInfo'

export default function PaymentAndBilling() {
  return (
    <Wrapper>
      <Header />
      <BillingInfo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PaymentAndBilling'
      sx={{
        display: 'grid',
        width: '1583px',
        height: '357px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '40px',
      }}
    >
      {children}
    </Box>
  )
}
