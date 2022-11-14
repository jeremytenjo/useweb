import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Title() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
      <WhatTheySayAbout1Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Title'
      sx={{
        display: 'grid',
        width: '329px',
        height: '124px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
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
      text={'Student Games'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 31.06999969482422,
        fontFamily: 'Poppins',
        lineHeight: '34.11090087890625px',
        textAlign: 'center',
      }}
    />
  )
}

const WhatTheySayAbout1Text = () => {
  return (
    <UsewebText
      text={
        'Over 10,000 students have completed our course. Below are some top Roblox games made by our students!'
      }
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 400,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '22.5px',
        textAlign: 'center',
      }}
    />
  )
}
