import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Footer from './Footer/Footer'
import PublicHeaderSmall from './PublicHeaderSmall/PublicHeaderSmall'
import Frame239227 from './Frame239227/Frame239227'

export default function SupportPage() {
  return (
    <Wrapper>
      <Footer />
      <WhatTheySayAboutText />
      <PublicHeaderSmall />
      <Frame239227 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SupportPage'
      sx={{
        display: 'grid',
        width: '1921px',
        height: '2788px',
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
      text={'Support'}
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
