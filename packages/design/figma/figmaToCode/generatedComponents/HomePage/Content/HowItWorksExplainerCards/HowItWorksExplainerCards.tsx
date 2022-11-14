import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame2061 from './Frame2061/Frame2061'

export default function HowItWorksExplainerCards() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
      <Frame2061 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='HowItWorksExplainerCards'
      sx={{
        display: 'grid',
        width: '1201.78px',
        height: '604.16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const WhatTheySayAboutText = () => {
  return (
    <UsewebText
      text={'How It Works'}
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
