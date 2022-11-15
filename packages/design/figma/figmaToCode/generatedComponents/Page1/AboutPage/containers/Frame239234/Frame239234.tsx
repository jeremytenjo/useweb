import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame239234() {
  return (
    <Wrapper>
      <WhatTheySayAboutText0 />
      <WeReOnAMissionToDeliText1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239234'
      sx={{
        display: 'grid',
        width: '549px',
        height: '142px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '22px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const WhatTheySayAboutText0 = () => {
  return (
    <UsewebText
      text={'About Us'}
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

const WeReOnAMissionToDeliText1 = () => {
  return (
    <UsewebText
      text={'Were on a mission to deliver engaging, curated courses.'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 700,
        fontSize: 50,
        fontFamily: 'Poppins',
        lineHeight: '64px',
        textAlign: 'center',
      }}
    />
  )
}
