import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CloseButtonIcon from './CloseButton/CloseButton'

export default function Header() {
  return (
    <Wrapper>
      <WhatSOnYourMindText />
      <CloseButtonIcon
        sx={{
          width: '100%',
          height: '11px',
          position: 'absolute',
          left: '264px',
          top: '22px',
          color: 'rgba(160, 174, 192, 1)',
        }}
        viewBox='0 0 11 11'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        position: 'relative',
        width: '100%',
        height: '56px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '26px',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: '7px',
        paddingRight: '7px',
        paddingTop: '16px',
        paddingBottom: '16px',
      }}
    >
      {children}
    </Box>
  )
}

const WhatSOnYourMindText = () => {
  return (
    <UsewebText
      text={"What's on your mind?"}
      sx={{
        width: '100%',
        color: 'rgba(26, 32, 44, 1)',
        fontWeight: 700,
        fontSize: 20,
        textAlign: 'center',
        fontFamily: 'Roboto',
        lineHeight: '20px',
      }}
    />
  )
}
