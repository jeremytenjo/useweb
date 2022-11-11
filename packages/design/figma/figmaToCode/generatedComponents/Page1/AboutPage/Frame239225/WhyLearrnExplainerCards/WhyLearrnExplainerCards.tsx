import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame2061 from './Frame2061/Frame2061'

export default function WhyLearrnExplainerCards() {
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
      data-id='WhyLearrnExplainerCards'
      sx={{
        display: 'grid',
        width: '1440.7px',
        height: '737.76px',
        color: 'rgba(245, 245, 245, 1)',
        backgroundColor: 'rgba(245, 245, 245, 1)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'auto',
        paddingLeft: '120px',
        paddingRight: '120px',
        paddingTop: '81px',
        paddingBottom: '81px',
      }}
    >
      {children}
    </Box>
  )
}

const WhatTheySayAboutText = () => {
  return (
    <UsewebText
      text={'Why learn with our courses?'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 38,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '64px',
      }}
    />
  )
}
