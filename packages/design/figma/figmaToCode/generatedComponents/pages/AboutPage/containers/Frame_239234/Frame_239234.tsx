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
    <UsewebBox data-id='Frame_239234' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const WhatTheySayAboutText = () => {
  return <UsewebText text={`About Us`} sx={{}} />
}

const WeReOnAMissionToDeliText = () => {
  return (
    <UsewebText
      text={`Were on a mission to deliver engaging, curated courses.`}
      sx={{}}
    />
  )
}
