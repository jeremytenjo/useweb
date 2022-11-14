import React from 'react'
import Box from '@useweb/ui/Box'

import CardInfo from './CardInfo/CardInfo'

export default function PaymentCard() {
  return (
    <Wrapper>
      <CardInfo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PaymentCard'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '110px',
        color: 'rgba(0, 51, 98, 1)',
        backgroundColor: 'rgba(0, 51, 98, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
