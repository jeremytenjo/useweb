import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import PublicHeaderSmall from './PublicHeaderSmall/PublicHeaderSmall'
import Footer from './Footer/Footer'
import Content from './Content/Content'

export default function TermsPage() {
  return (
    <Wrapper>
      <PublicHeaderSmall />
      <WhatTheySayAboutText />
      <Footer />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TermsPage'
      sx={{
        display: 'grid',
        width: '1921px',
        height: '2668px',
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
      text={'Terms and Service'}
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
