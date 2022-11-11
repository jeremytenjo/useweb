import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <SimplePricingNoHiddeText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '321px',
        height: '55px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8.619081497192383px',
      }}
    >
      {children}
    </Box>
  )
}

const SimplePricingNoHiddeText = () => {
  return (
    <UsewebText
      text={'Simple Pricing. No Hidden Fees. Great courses for your success.'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '21.547704696655273px',
      }}
    />
  )
}
