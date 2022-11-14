import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Terms() {
  return (
    <Wrapper>
      <ByProceedingYouAreAgText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Terms'
      sx={{
        display: 'grid',
        width: '363px',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const ByProceedingYouAreAgText = () => {
  return (
    <UsewebText
      text={'By proceeding, you are agreeing to our Terms of Service and Privacy Policy'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '20px',
        textAlign: 'center',
      }}
    />
  )
}
