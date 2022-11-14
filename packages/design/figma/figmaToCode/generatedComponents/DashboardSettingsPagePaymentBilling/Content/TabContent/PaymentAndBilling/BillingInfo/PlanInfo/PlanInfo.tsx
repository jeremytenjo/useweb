import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import PaymentCard from './PaymentCard/PaymentCard'

export default function PlanInfo() {
  return (
    <Wrapper>
      <Header />
      <PaymentCard />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PlanInfo'
      sx={{
        display: 'grid',
        width: '771.5px',
        height: '257px',
        background:
          'linear-gradient(0deg, rgba(63, 148, 255, 1) 0%, rgba(0, 95, 237, 1) 100%)',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'space-between',
        paddingLeft: '25px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '25px',
      }}
    >
      {children}
    </Box>
  )
}
