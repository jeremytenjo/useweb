import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function CardNumber() {
  return (
    <Wrapper>
      <CardNumber0Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CardNumber'
      sx={{
        display: 'grid',
        width: '90px',
        height: '17px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const CardNumber0Text = () => {
  return (
    <UsewebText
      text={'Card Number|'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '16.94318199157715px',
        textAlign: 'left',
      }}
    />
  )
}
