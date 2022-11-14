import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Head() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Head'
      sx={{
        display: 'grid',
        width: '361px',
        height: '27px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '15px',
        justifyContent: 'center',
        alignContent: 'start',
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
        width: '100%',
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 27,
        fontFamily: 'Poppins',
        lineHeight: '26.07106590270996px',
        textAlign: 'center',
      }}
    />
  )
}
