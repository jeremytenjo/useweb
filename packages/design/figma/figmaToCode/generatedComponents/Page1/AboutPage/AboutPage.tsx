import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import PublicHeaderSmall from './PublicHeaderSmall/PublicHeaderSmall'
import Frame239225 from './Frame239225/Frame239225'
import Footer from './Footer/Footer'

export default function AboutPage() {
  return (
    <Wrapper>
      <PublicHeaderSmall />
      <WhatTheySayAboutText />
      <WeReOnAMissionToDeliText />
      <Frame239225 />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AboutPage'
      sx={{
        display: 'grid',
        width: '1921px',
        height: '3959px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
      }}
    >
      {children}
    </Box>
  )
}

const WhatTheySayAboutText = () => {
  return (
    <UsewebText
      text={'About Us'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 50,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '64px',
      }}
    />
  )
}

const WeReOnAMissionToDeliText = () => {
  return (
    <UsewebText
      text={'Were on a mission to deliver engaging, curated courses.'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        backgroundColor: 'rgba(0, 0, 0, 1)',
        fontWeight: 700,
        fontSize: 50,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '64px',
      }}
    />
  )
}
