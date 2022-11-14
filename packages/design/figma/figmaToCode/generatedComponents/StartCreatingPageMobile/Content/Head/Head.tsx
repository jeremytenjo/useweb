import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Head() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
      <StartYourJouneyWithTText />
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
        height: '82px',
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
      text={'Start Creating'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 27,
        fontFamily: 'Poppins',
        lineHeight: '26.07106590270996px',
        textAlign: 'center',
      }}
    />
  )
}

const StartYourJouneyWithTText = () => {
  return (
    <UsewebText
      text={'Start your jouney with these fun minigames'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '20px',
        textAlign: 'center',
      }}
    />
  )
}
