import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Title() {
  return (
    <Wrapper>
      <WhatTheySayAboutText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Title'
      sx={{
        display: 'grid',
        width: '295px',
        height: '69px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        justifyContent: 'center',
        alignContent: 'auto',
        alignItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const WhatTheySayAboutText = () => {
  return (
    <UsewebText
      text={'Choose YourPlan!'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        backgroundColor: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 27,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '34.11090087890625px',
      }}
    />
  )
}
