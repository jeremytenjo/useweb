import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame_239234() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
      <WeReOnAMissionToDeliText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_239234'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '549px',
        height: '142px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '22px',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const WhatTheySayAboutText = () => {
  return (
    <UsewebText
      text={`About Us`}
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

const WeReOnAMissionToDeliText = () => {
  return (
    <UsewebText
      text={`Were on a mission to deliver engaging, curated courses.`}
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
