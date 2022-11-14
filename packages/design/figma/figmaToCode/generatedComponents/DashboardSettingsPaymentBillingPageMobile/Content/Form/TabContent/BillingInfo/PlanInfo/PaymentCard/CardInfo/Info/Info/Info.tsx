import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Info() {
  return (
    <Wrapper>
      <VisaEndingIn1234Text />
      <Expiry032025Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
        width: '100%',
        height: '33px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13px',
      }}
    >
      {children}
    </Box>
  )
}

const VisaEndingIn1234Text = () => {
  return (
    <UsewebText
      text={'Visa ending in 1234'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '10px',
        textAlign: 'left',
      }}
    />
  )
}

const Expiry032025Text = () => {
  return (
    <UsewebText
      text={'Expiry 03/2025'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 500,
        fontSize: 13,
        fontFamily: 'Poppins',
        lineHeight: '10px',
        textAlign: 'left',
      }}
    />
  )
}
