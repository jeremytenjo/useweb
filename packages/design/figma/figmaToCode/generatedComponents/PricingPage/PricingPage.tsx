import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Footer from './Footer/Footer'
import PublicHeaderSmall from './PublicHeaderSmall/PublicHeaderSmall'
import Frame239226 from './Frame239226/Frame239226'

export default function PricingPage() {
  return (
    <Wrapper>
      <Footer />
      <PublicHeaderSmall />
      <ReadyToGetStartedText />
      <ChooseAPlanTailoredTText />
      <Frame239226 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PricingPage'
      sx={{
        display: 'grid',
        width: '1921px',
        height: '3344px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
      }}
    >
      {children}
    </Box>
  )
}

const ReadyToGetStartedText = () => {
  return (
    <UsewebText
      text={'Ready to get Started?'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 50,
        fontFamily: 'Poppins',
        lineHeight: '64px',
        textAlign: 'center',
      }}
    />
  )
}

const ChooseAPlanTailoredTText = () => {
  return (
    <UsewebText
      text={'Choose a plan tailored to your needs'}
      sx={{
        color: 'rgba(61, 61, 61, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
